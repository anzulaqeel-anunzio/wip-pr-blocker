// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel

/*
 * Developed for Anunzio International by Anzul Aqeel
 * Contact +971545822608 or +971585515742
 */

const core = require('@actions/core');
const github = require('@actions/github');

async function run() {
    try {
        const token = core.getInput('token');
        const keywordsInput = core.getInput('keywords');

        const keywords = keywordsInput.split(',').map(k => k.trim().toLowerCase()).filter(k => k.length > 0);
        const octokit = github.getOctokit(token);
        const { owner, repo, number } = github.context.issue;

        if (!number) {
            console.log('Not a PR. Skipping.');
            return;
        }

        const { data: pullRequest } = await octokit.rest.pulls.get({
            owner,
            repo,
            pull_number: number
        });

        const title = pullRequest.title.toLowerCase();
        const labels = pullRequest.labels.map(l => l.name.toLowerCase());

        let blocked = false;
        let reason = '';

        // Check title
        for (const k of keywords) {
            if (title.includes(k)) {
                blocked = true;
                reason = `Title contains blocked keyword: "${k}"`;
                break;
            }
        }

        // Check labels
        if (!blocked) {
            for (const label of labels) {
                for (const k of keywords) {
                    if (label.includes(k)) {
                        blocked = true;
                        reason = `Label contains blocked keyword: "${k}"`;
                        break;
                    }
                }
                if (blocked) break;
            }
        }

        if (blocked) {
            core.setFailed(`PR is blocked. ${reason}`);
        } else {
            console.log('PR is clean. No WIP keywords found.');
        }

    } catch (error) {
        core.setFailed(error.message);
    }
}

run();

// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel

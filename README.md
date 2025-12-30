# WIP PR Blocker

Prevent premature merges by blocking Pull Requests labeled as "Work In Progress".

## Features

-   **Keyword Detection**: Blocks merges if title/label contains "WIP", "Draft", or "Do Not Merge".
-   **Custom Keywords**: Configure which terms block the merge.
-   **Immediate Feedback**: Fails the check instantly so authors know to update status.

## Usage

Create a workflow file (e.g., `.github/workflows/wip-block.yml`):

```yaml
name: WIP Blocker
on: [pull_request]

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Block WIP PRs
        uses: ./
        with:
          token: ${{ secrets.GITHUB_TOKEN }}
          keywords: 'WIP,Draft,Do Not Merge'
```

## Inputs

| Input | Description | Default |
| :--- | :--- | :--- |
| `token` | GITHUB_TOKEN | `${{ github.token }}` |
| `keywords` | Comma-separate list of blocking keywords | `WIP,wip,Work In Progress,Draft` |

## Contact

Developed for Anunzio International by Anzul Aqeel.
Contact +971545822608 or +971585515742.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.


---
### 🔗 Part of the "Ultimate Utility Toolkit"
This tool is part of the **[Anunzio International Utility Toolkit](https://github.com/anzulaqeel-anunzio/ultimate-utility-toolkit)**.
Check out the full collection of **180+ developer tools, scripts, and templates** in the master repository.

Developed for Anunzio International by Anzul Aqeel.

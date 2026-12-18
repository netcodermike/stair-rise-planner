# Stair Rise Planner

Compare equal riser counts that fit a user-specified height and tread run.

![Sample run from Stair Rise Planner](docs/demo.webp)

## Run

Install Node.js 22 or newer. Run these commands from the repository root.

```sh
node app.mjs sample.json
```

Replace `sample.json` with a JSON file following the same structure. The app prints a JSON report to standard output.

Supply positive dimensions in a common unit. With n risers, the layout has n−1 treads. Recommendations minimize distance from the midpoint of the desired rise range.

## Verify

Run `python check.py` with Python 3.11 or newer after the build step when applicable. The check verifies the bundled scenario and confirms that an invalid input returns an error.

## Report field `recommendedTreads`

Report the tread count for the preferred layout, excluding the upper landing. No fit returns null. JSON input supports UTF-8 with or without a byte order mark.

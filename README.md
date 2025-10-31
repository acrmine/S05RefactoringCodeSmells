# Section 5 – Refactoring Code Smells in Practice

## Identified Code Smells

- Mysterious names: the names of the grabbed div elements and a couple other things are not readable
  - **Refactoring Method**: Renamed all variables to more descriptive names

- Copius amounts of comments: some are useful but others describe incrementing or decrementing variables
  - **Refactoring Method**: Comments that were useless got deleted, comments over event listners got slightly more descriptive in lieu of having the need to put them all in functions that could be properly named. More properly named variables allowed the deletion of some other comments too.

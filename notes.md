# Issues faced during developement:

- Added an empty-results state and displayed a message because the page remained blank when a search returned no matching jobs.
- Had trouble running the Python tests because I was executing them from a different directory; fixed it by running the tests from the project root.
- Initially tried modifying the original jobs array while filterin. Discarded that approach and used .filter() to create a separate filtered list.
- The city filter wasn't handling different spellings of the same city; fixed it by normalizing city names before comparison.
- Faced duplicate city options due to inconsistent naming and casing in the dataset (e.g., Pune/PUNE, Bangalore/Bengaluru). Added city aliases and case-insensitive normalization to standardize the dropdown and filtering.
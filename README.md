# SchemeServe Tech Test

## Trade Offs

1. Using React + Vite. - To me this is a sensible choice for the scope of the application, which is a small client-side app that uses external APIs. React and Vite is lightweight and allowed for a fast development workflow. However, if it were to grow and require file-based routing or server-side rendering then a better choice would have been to use a framework such as Next. Making this choice means that expanding the application in future might take much more effort (by migrating it to Next).

2. Use of Tailwind CSS. - Using tailwind to style this dashboard made sense as it's fairly quick to develop and apply consistent styling across components. It also has built in response design which can make styling an app for different devices easier (as you don't have to use media queries etc). However, this can lead to cluttered JSX when many classes are applied and lead to duplication of groups of classes when multiple components require the same styling. This can also makes re-styling a more onerous task as styles need to be updated in every component rather than in one CSS class.

3. Filtering of data. - This is currently done on the frontend as 1. the police data API doesn't support filtering and 2. it's a fine choice for a small scale application as it's fast and responsive. For a production application I would ideally want to do this by updating the search params sent to the external API in order to improve performance and scalability. Whilst developing I have been looking at max 4 postcodes at any time, but there is currently no limit to the number of postcodes that I can enter. Users will always surprise you by what they try so I would want to protect against someone copying and pasting hundreds of postcodes in to the search. For small amounts of data, filtering frontend is fine and responsive, but when data sets become large this will be inefficient. As the police API doesn't support filtering, we'd have to introduce a backend service that fetches and stores the data and apply filtering that way. If we add filtering to query params it would also allow for bookmarking of filtered data.

## Improvements

1. Save previously validated postcodes. If a postcode has already been validated then there is no need to re-validate it when another postcode is entered. I would want to create a postcode cache, probably using local storage, that would save any previously entered and valid postcodes. In the runSearch function, I would first check the cache for each postcode and only validate the postcodes that hadn't been validated. This would reduce the number of API calls made and improve performance. The cache could also be used for the stretch goal of historic search.

2. Let users know what postcode they have entered is not valid. At the moment, there is no feedback for the user so if a postcode is not valid they only see data from the postcodes that are. I'd want to implement something that highlights that a postcode is not valid, probably an alert underneath the input.

## Not happy

1. One failed postcode validation is going to reject the entire batch and so prevent all results from being displayed. It would have been better to implement some sort of re-try mechanism, more granular error handling and give users feedback if requests were failing.

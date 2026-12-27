# New vision

I want this to be a much more fluid and flexible application. An application that looks very nice and modern with moving backgrounds and shiz, and you can navigate through related data very easily. I want to create that.

However, I don't yet understand language enough yet, so I'll put off working on the application for now. I'll work on learning language independently, then build the new application.

What I've done so far has given me a solid idea for what the application would look like and how it would work. That's definitely nice.

# Design

## To Do

1. Sidebar + page content: How to make the sidebar shorten + expand, and how to make the rest of the webpage expand + shorten as a response (probably a useState that is edited via a button click in the sidebar, which then edits the width of the sidebar + the left of the main)

## Design phiolosophy

1. Reference the ID of specific documents, not the created key lol. Make everything easy to edit.
2. Create logic flowcharts to keep track of all variance in code

# Pages

## Included in side menu

1. Dashboard - General info about what's written, last page visited, etc
2. Phoneme Library - A fancy library to view all info about phonemes, maybe add some
3. Language Library - A fancy library to view all the languages, add + edit. Any editing of a language would be sprung from this page
4. Word generator - A simple generator of words given a language's rules
5. Dictionary - See all words, languages, etc

## Excluded from side menu

1. Langauge editor

# Features

1. Phoneme library. Easy to reference info for any given sound
2. Language Generation. Create a language and set notes for it (saved )
3. Adjust aspects of the language

- Phonemes included in the language
- Phonotactics (Onset + coda sizes, allowed clusters, unique syllables)
- Orthography (Writing system, spelling conventions (probably want to preload this with options))
- Graphemes (probably want to go off the sound first, then the actual characteristic. Allow for multiple representations in a language ("trude" how is "ude" a thing))
- Morphemes (data pertaining to what kind it is, and where it comes from)
- Words (data pertaining to what kind it is, where it comes from, auto generated placeholder meaning based on included morphemes (can be edited and saved! Think Jiairei))

4. Auto generation of morphemes 
5. A library (table...?) of all data, neatly organized. Each can be expanded. Probably simple attributes for display, then more complicated data that can be expanded and reference other things.
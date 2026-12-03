import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  FiltersSchema,
  LanguagesSchema,
  LemmatronSchema,
  NgramsResultSchema,
  RegionsSchema,
  RetrieveEntrySchema,
  SentencesResultsSchema,
  StatsWordResultListSchema,
  StatsWordResultSchema,
  ThesaurusSchema,
  UtilityLabelsSchema,
  WordlistSchema,
} from './components'

export const contract = {
  getDomainsSourceDomainsLanguageTargetDomainsLanguage: oc
    .route({
      method: 'GET',
      path: '/domains/{source_domains_language}/{target_domains_language}',
      tags: ['Utility'],
      summary: 'Lists available domains in a bilingual dataset',
      description:
        'Returns a list of the available [domains](documentation/glossary?term=domain) for a given bilingual language dataset.\n',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        source_domains_language: v.picklist(['en', 'es', 'nso', 'zu', 'ur', 'de', 'pt']),
        target_domains_language: v.picklist([
          'es',
          'nso',
          'zu',
          'ms',
          'id',
          'tn',
          'ro',
          'de',
          'pt',
        ]),
      }),
    )
    .output(UtilityLabelsSchema),
  getDomainsSourceLanguage: oc
    .route({
      method: 'GET',
      path: '/domains/{source_language}',
      tags: ['Utility'],
      summary: 'Lists available domains in a monolingual dataset',
      description:
        'Returns a list of the available [domains](documentation/glossary?term=domain) for a given monolingual language dataset.\n',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        source_language: v.picklist([
          'en',
          'es',
          'nso',
          'zu',
          'hi',
          'sw',
          'ur',
          'de',
          'pt',
          'ta',
          'gu',
        ]),
      }),
    )
    .output(UtilityLabelsSchema),
  getEntriesSourceLanguageWordIdSentences: oc
    .route({
      method: 'GET',
      path: '/entries/{source_language}/{word_id}/sentences',
      tags: ['The Sentence Dictionary'],
      summary: 'Retrieve corpus sentences for a given word',
      description:
        '\nUse this to retrieve sentences extracted from  corpora which show how a word is used in the language. This is available for English and Spanish. For English, the sentences are linked to the correct [sense](documentation/glossary?term=sense) of the word in the dictionary. In Spanish, they are linked at the [headword](documentation/glossary?term=headword) level.\n  <div id="sentences"></div>\n',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        source_language: v.picklist(['en', 'es']),
        word_id: v.optional(v.string(), 'ace'),
      }),
    )
    .output(SentencesResultsSchema),
  getEntriesSourceLangWordId: oc
    .route({
      method: 'GET',
      path: '/entries/{source_lang}/{word_id}',
      tags: ['Dictionary entries'],
      summary: 'Retrieve dictionary information for a given word',
      description:
        "\nUse this to retrieve definitions, [pronunciations](documentation/glossary?term=pronunciation), example sentences, [grammatical information](documentation/glossary?term=grammaticalfeatures) and [word origins](documentation/glossary?term=etymology). It only works for dictionary [headwords](documentation/glossary?term=headword), so you may need to use the [Lemmatron](documentation/glossary?term=lemma) first if your input is likely to be an [inflected](documentation/glossary?term=inflection) form (e.g., 'swimming'). This would return the linked [headword](documentation/glossary?term=headword) (e.g., 'swim') which you can then use in the Entries endpoint. Unless specified using a region filter, the default lookup will be the Oxford Dictionary of English (GB). \n  <div id=\"dictionary_entries\"></div>\n",
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        source_lang: v.picklist(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
        word_id: v.optional(v.string(), 'ace'),
      }),
    )
    .output(RetrieveEntrySchema),
  getEntriesSourceLangWordIdAntonyms: oc
    .route({
      method: 'GET',
      path: '/entries/{source_lang}/{word_id}/antonyms',
      tags: ['Thesaurus'],
      summary: 'Retrieve words that mean the opposite',
      description:
        '\nRetrieve words that are opposite in meaning to the input word ([antonym](documentation/glossary?term=thesaurus)).\n\n  <div id="antonyms"></div>\n',
      successDescription: 'Successful response.',
    })
    .input(v.object({ source_lang: v.literal('en'), word_id: v.optional(v.string(), 'ace') }))
    .output(ThesaurusSchema),
  getEntriesSourceLangWordIdRegionsRegion: oc
    .route({
      method: 'GET',
      path: '/entries/{source_lang}/{word_id}/regions={region}',
      tags: ['Dictionary entries'],
      summary: 'Specify GB or US dictionary for English entry search',
      description:
        '\nUSe this filter to restrict the lookup to either our Oxford Dictionary of English (GB) or New Oxford American Dictionary (US).\n',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        source_lang: v.literal('en'),
        word_id: v.optional(v.string(), 'ace'),
        region: v.picklist(['gb', 'us']),
      }),
    )
    .output(RetrieveEntrySchema),
  getEntriesSourceLangWordIdSynonyms: oc
    .route({
      method: 'GET',
      path: '/entries/{source_lang}/{word_id}/synonyms',
      tags: ['Thesaurus'],
      summary: 'Retrieve words that are similar',
      description:
        '\nUse this to retrieve words that are similar in meaning to the input word ([synonym](documentation/glossary?term=synonym)).\n\n  <div id="synonyms"></div>\n',
      successDescription: 'Successful response.',
    })
    .input(v.object({ source_lang: v.literal('en'), word_id: v.optional(v.string(), 'ace') }))
    .output(ThesaurusSchema),
  getEntriesSourceLangWordIdSynonymsAntonyms: oc
    .route({
      method: 'GET',
      path: '/entries/{source_lang}/{word_id}/synonyms;antonyms',
      tags: ['Thesaurus'],
      summary: 'Retrieve synonyms and antonyms for a given word',
      description:
        '\nRetrieve available [synonyms](documentation/glossary?term=thesaurus) and [antonyms](documentation/glossary?term=thesaurus) for a given word and language. \n\n  <div id="synonyms_and_antonyms"></div>\n',
      successDescription: 'Successful response.',
    })
    .input(v.object({ source_lang: v.literal('en'), word_id: v.optional(v.string(), 'ace') }))
    .output(ThesaurusSchema),
  getEntriesSourceLangWordIdFilters: oc
    .route({
      method: 'GET',
      path: '/entries/{source_lang}/{word_id}/{filters}',
      tags: ['Dictionary entries'],
      summary: 'Apply filters to response',
      description:
        "\nUse filters to limit the [entry](documentation/glossary?term=entry) information that is returned. For example, you may only require definitions and not everything else, or just [pronunciations](documentation/glossary?term=pronunciation). The full list of filters can be retrieved from the filters Utility endpoint. You can also specify values within the filter using '='. For example 'grammaticalFeatures=singular'. Filters can also be combined using a semicolon.\n\n  <div id=\"dictionary_entries_filters\"></div>\n",
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        source_lang: v.picklist(['en', 'es', 'lv', 'hi', 'sw', 'ta', 'gu', 'fr']),
        word_id: v.optional(v.string(), 'ace'),
        filters: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.optional(v.string(), 'grammaticalFeatures=singular,past;lexicalCategory=noun'),
        ),
      }),
    )
    .output(RetrieveEntrySchema),
  getEntriesSourceTranslationLanguageWordIdTranslationsTargetTranslationLanguage: oc
    .route({
      method: 'GET',
      path: '/entries/{source_translation_language}/{word_id}/translations={target_translation_language}',
      tags: ['Translation'],
      summary: 'Retrieve translation for a given word',
      description:
        '\nUse this to return translations for a given word. In the event that a word in the dataset does not have a direct translation, the response will be a [definition](documentation/glossary?term=entry) in the target language.\n\n  <div id="translation"></div>\n',
      successDescription:
        "Successful response. In case word doesn't have a direct translation a response would be definitions.",
    })
    .input(
      v.object({
        source_translation_language: v.picklist([
          'en',
          'es',
          'nso',
          'zu',
          'ms',
          'id',
          'tn',
          'ur',
          'de',
          'pt',
        ]),
        word_id: v.optional(v.string(), 'change'),
        target_translation_language: v.picklist([
          'es',
          'nso',
          'zu',
          'ms',
          'id',
          'tn',
          'ro',
          'de',
          'pt',
        ]),
      }),
    )
    .output(RetrieveEntrySchema),
  getFilters: oc
    .route({
      method: 'GET',
      path: '/filters',
      tags: ['Utility'],
      summary: 'Lists available filters',
      description: 'Returns a list of all the valid filters to construct API calls.\n',
      successDescription: 'Successful response.',
    })
    .output(FiltersSchema),
  getFiltersEndpoint: oc
    .route({
      method: 'GET',
      path: '/filters/{endpoint}',
      tags: ['Utility'],
      summary: 'Lists available filters for specific endpoint',
      description:
        'Returns a list of all the valid filters for a given endpoint to construct API calls.\n',
      successDescription: 'Successful response.',
    })
    .input(v.object({ endpoint: v.picklist(['entries', 'inflections', 'translations']) }))
    .output(FiltersSchema),
  getGrammaticalFeaturesSourceLanguage: oc
    .route({
      method: 'GET',
      path: '/grammaticalFeatures/{source_language}',
      tags: ['Utility'],
      summary: 'Lists available grammatical features in a dataset',
      description:
        'Returns a list of the available [grammatical features](documentation/glossary?term=grammaticalfeatures) for a given language dataset.\n',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        source_language: v.picklist([
          'en',
          'es',
          'lv',
          'nso',
          'zu',
          'ms',
          'tn',
          'ur',
          'hi',
          'sw',
          'de',
          'pt',
          'ta',
          'gu',
        ]),
      }),
    )
    .output(UtilityLabelsSchema),
  getInflectionsSourceLangWordIdFilters: oc
    .route({
      method: 'GET',
      path: '/inflections/{source_lang}/{word_id}/{filters}',
      tags: ['Lemmatron'],
      summary: 'Check a word exists in the dictionary and retrieve its root form',
      description:
        '\nUse this to check if a word exists in the dictionary, or what \'root\' form it links to (e.g., swimming > swim). The response tells you the possible [lemmas](documentation/glossary?term=lemma) for a given [inflected](documentation/glossary?term=inflection) word. This can then be combined with other endpoints to retrieve more information.\n\n  <div id="lemmatron"></div>\n',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        source_lang: v.picklist(['en', 'es', 'hi', 'nso', 'tn', 'zu', 'de', 'pt']),
        filters: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.optional(v.string(), 'grammaticalFeatures=singular,past;lexicalCategory=noun'),
        ),
        word_id: v.optional(v.string(), 'swimming'),
      }),
    )
    .output(LemmatronSchema),
  getLanguages: oc
    .route({
      method: 'GET',
      path: '/languages',
      tags: ['Utility'],
      summary: 'Lists available dictionaries',
      description:
        'Returns a list of monolingual and bilingual language datasets available in the API\n',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        sourceLanguage: v.optional(
          v.picklist([
            'es',
            'en',
            'lv',
            'nso',
            'zu',
            'ms',
            'id',
            'tn',
            'ur',
            'hi',
            'sw',
            'ro',
            'de',
            'pt',
            'ta',
            'gu',
          ]),
        ),
        targetLanguage: v.optional(
          v.picklist(['es', 'en', 'lv', 'nso', 'zu', 'ms', 'id', 'tn', 'ur', 'hi', 'sw', 'ro']),
        ),
      }),
    )
    .output(LanguagesSchema),
  getLexicalcategoriesLanguage: oc
    .route({
      method: 'GET',
      path: '/lexicalcategories/{language}',
      tags: ['Utility'],
      summary: 'Lists available lexical categories in a dataset',
      description:
        'Returns a list of available [lexical categories](documentation/glossary?term=lexicalcategory) for a given language dataset.\n',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        language: v.picklist([
          'es',
          'en',
          'lv',
          'nso',
          'zu',
          'ms',
          'id',
          'tn',
          'ur',
          'hi',
          'sw',
          'ro',
          'de',
          'pt',
          'ta',
          'gu',
        ]),
      }),
    )
    .output(UtilityLabelsSchema),
  getRegionsSourceLanguage: oc
    .route({
      method: 'GET',
      path: '/regions/{source_language}',
      tags: ['Utility'],
      summary: 'Lists available regions in a monolingual dataset',
      description:
        'Returns a list of the available [regions](documentation/glossary?term=regions) for a given monolingual language dataset.\n',
      successDescription: 'Successful response.',
    })
    .input(v.object({ source_language: v.literal('en') }))
    .output(RegionsSchema),
  getRegistersSourceLanguage: oc
    .route({
      method: 'GET',
      path: '/registers/{source_language}',
      tags: ['Utility'],
      summary: 'Lists available registers in a  monolingual dataset',
      description:
        'Returns a list of the available [registers](documentation/glossary?term=registers) for a given monolingual language dataset.\n',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        source_language: v.picklist([
          'en',
          'es',
          'hi',
          'id',
          'lv',
          'ms',
          'sw',
          'ur',
          'de',
          'pt',
          'ta',
          'gu',
        ]),
      }),
    )
    .output(UtilityLabelsSchema),
  getRegistersSourceRegisterLanguageTargetRegisterLanguage: oc
    .route({
      method: 'GET',
      path: '/registers/{source_register_language}/{target_register_language}',
      tags: ['Utility'],
      summary: 'Lists available registers in a bilingual dataset',
      description:
        'Returns a list of the available [registers](documentation/glossary?term=registers) for a given bilingual language dataset.\n',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        source_register_language: v.picklist(['en', 'es', 'ms', 'id', 'ur', 'de', 'pt']),
        target_register_language: v.picklist([
          'es',
          'en',
          'nso',
          'zu',
          'ms',
          'id',
          'tn',
          'ro',
          'de',
          'pt',
        ]),
      }),
    )
    .output(UtilityLabelsSchema),
  getSearchSourceLang: oc
    .route({
      method: 'GET',
      path: '/search/{source_lang}',
      tags: ['Search'],
      summary: 'Retrieve possible matches to input',
      description:
        '\nUse this to retrieve possible [headword](documentation/glossary?term=headword) matches for a given string of text. The results are culculated using headword matching, fuzzy matching, and [lemmatization](documentation/glossary?term=lemma) \n\n  <div id="search"></div>\n',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        source_lang: v.picklist(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
        q: v.optional(v.optional(v.string(), 'eye')),
        prefix: v.optional(v.optional(v.union([v.literal('false'), v.literal('true')]), 'false')),
        regions: v.optional(v.string()),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(WordlistSchema),
  getSearchSourceSearchLanguageTranslationsTargetSearchLanguage: oc
    .route({
      method: 'GET',
      path: '/search/{source_search_language}/translations={target_search_language}',
      tags: ['Search'],
      summary: 'Retrieve possible translation matches to input',
      description:
        '\nUse this to find matches in our translation dictionaries.\n\n  <div id="search_translation"></div>\n',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        source_search_language: v.picklist([
          'en',
          'es',
          'nso',
          'zu',
          'ms',
          'id',
          'tn',
          'ur',
          'de',
          'pt',
        ]),
        target_search_language: v.picklist(['es', 'nso', 'zu', 'ms', 'id', 'tn', 'ro', 'de', 'pt']),
        q: v.optional(v.optional(v.string(), 'eye')),
        prefix: v.optional(v.optional(v.union([v.literal('false'), v.literal('true')]), 'false')),
        regions: v.optional(v.string()),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(WordlistSchema),
  getStatsFrequencyNgramsSourceLangCorpusNgramSize: oc
    .route({
      method: 'GET',
      path: '/stats/frequency/ngrams/{source_lang}/{corpus}/{ngram-size}/',
      tags: ['LexiStats'],
      summary: 'Retrieve the frequency of ngrams (1-4) derived from a corpus',
      description:
        'This endpoint returns frequencies of ngrams of size 1-4. That is the number of times a word (ngram size = 1) or words (ngram size > 1) appear in the corpus. Ngrams are case sensitive ("I AM" and "I am" will have different frequency) and frequencies are calculated per word (true case) so "the book" and "the books" are two different ngrams. The results can be filtered based on query parameters. <br> <br> Parameters can be provided in PATH, GET or POST (form or json). The parameters in PATH are overridden by parameters in GET, POST and json (in that order). In PATH, individual options are separated by semicolon and values are separated by commas (where multiple values can be used). <br> <br> Example for bigrams (ngram of size 2):\n* PATH: /tokens=a word,another word\n* GET: /?tokens=a word&tokens=another word\n* POST (json):\n\n  ```javascript\n    {\n        "tokens": ["a word", "another word"]\n    }\n  ```\n\nEither "tokens" or "contains" has to be provided. <br> <br> Some queries with "contains" or "sort" can exceed the 30s timeout, in which case the API will return an error message with status code 503. You mitigate this by providing additional restrictions such as "minFrequency" and "maxFrequency". <br> <br> You can use the parameters "offset" and "limit" to paginate through large result sets. For convenience, the HTTP header "Link" is set on the response to provide links to "first", "self", "next", "prev" and "last" pages of results (depending on the context). For example, if the result set contains 50 results and the parameter "limit" is set to 25, the Links header will contain an URL for the first 25 results and the next 25 results. <br> <br> Some libraries such as python\'s `requests` can parse the header automatically and offer a convenient way of iterating through the results. For example:\n```python def get_all_results(url):\n    while url:\n        r = requests.get(url)\n        r.raise_for_status()\n        for item in r.json()[\'results\']:\n          yield item\n        url = r.links.get(\'next\', {}).get(\'url\')\n```\n',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        source_lang: v.optional(v.string(), 'en'),
        corpus: v.optional(v.string(), 'nmc'),
        'ngram-size': v.optional(v.string(), '2'),
        tokens: v.optional(v.optional(v.string(), 'a word')),
        contains: v.optional(v.string()),
        punctuation: v.optional(v.string()),
        format: v.optional(v.optional(v.string(), 'oup')),
        minFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        maxFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        minDocumentFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        maxDocumentFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        collate: v.optional(v.string()),
        sort: v.optional(v.string()),
        offset: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        limit: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '100',
          ),
        ),
      }),
    )
    .output(NgramsResultSchema),
  getStatsFrequencyWordSourceLang: oc
    .route({
      method: 'GET',
      path: '/stats/frequency/word/{source_lang}/',
      tags: ['LexiStats'],
      summary: 'Retrieve the frequency of a word derived from a corpus.',
      description:
        'This endpoint provides the frequency of a given word. When multiple database records match the query parameters, the returned frequency is the sum of the individual frequencies. For example, if the query parameters are lemma=test, the returned frequency will include the verb "test", the noun "test" and the adjective "test" in all forms (Test, tested, testing, etc.) <br> <br> If you are interested in the frequency of the word "test" but want to exclude other forms (e.g., tested) use the option trueCase=test. Normally, the word "test" will be spelt with a capital letter at the beginning of a sentence. The option trueCase will ignore this and it will count "Test" and "test" as the same token. If you are interested in frequencies of "Test" and "test", use the option wordform=test or wordform=Test. Note that trueCase is not just a lower case of the word as some words are genuinely spelt with a capital letter such as the word "press" in Oxford University Press. <br> <br> Parameters can be provided in PATH, GET or POST (form or json). The parameters in PATH are overriden by parameters in GET, POST and json (in that order). In PATH, individual options are separated by semicolon and values are separated by commas (where multiple values can be used). Examples:\n* PATH: /lemma=test;lexicalCategory=noun\n* GET: /?lemma=test&lexicalCategory=noun\n* POST (json):\n\n  ```javascript\n    {\n      "lemma": "test",\n      "lexicalCategory": "noun"\n    }\n  ```\n\n<br> One of the options wordform/trueCase/lemma/lexicalCategory has to be provided.\n',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        source_lang: v.optional(v.string(), 'en'),
        corpus: v.optional(v.optional(v.string(), 'nmc')),
        wordform: v.optional(v.string()),
        trueCase: v.optional(v.string()),
        lemma: v.optional(v.optional(v.string(), 'test')),
        lexicalCategory: v.optional(v.string()),
      }),
    )
    .output(StatsWordResultSchema),
  getStatsFrequencyWordsSourceLang: oc
    .route({
      method: 'GET',
      path: '/stats/frequency/words/{source_lang}/',
      tags: ['LexiStats'],
      summary: 'Retrieve a list of frequencies of a word/words derived from a corpus.',
      description:
        'This endpoint provides a list of frequencies for a given word or words. Unlike the /word/ endpoint, the results are split into the smallest units. <br> <br> To exclude a specific value, prepend it with the minus sign (\'-\'). For example, to get frequencies of the lemma \'happy\' but exclude superlative forms (i.e., happiest) you could use options \'lemma=happy;grammaticalFeatures=-degreeType:superlative\'. <br> <br> Parameters can be provided in PATH, GET or POST (form or json). The parameters in PATH are overridden by parameters in GET, POST and json (in that order). In PATH, individual options are separated by semicolon and values are separated by commas (where multiple values can be used). <br> <br> The parameters wordform/trueCase/lemma/lexicalCategory also exist in a plural form, taking a lists of items. Examples:\n* PATH: /wordforms=happy,happier,happiest\n* GET: /?wordforms=happy&wordforms=happier&wordforms=happiest\n* POST (json):\n```javascript\n  {\n    "wordforms": ["happy", "happier", "happiest"]\n  }\n```\nA mor complex example of retrieving frequencies of multiple lemmas:\n```\n  {\n      "lemmas": ["happy", "content", "cheerful", "cheery", "merry", "joyful", "ecstatic"],\n      "grammaticalFeatures": {\n          "adjectiveFunctionType": "predicative"\n      },\n      "lexicalCategory": "adjective",\n      "sort": ["lemma", "-frequency"]\n  }\n```\nSome queries with "collate" or "sort" can exceed the 30s timeout, in which case the API will return an error message with status code 503. You mitigate this by providing additional restrictions such as "minFrequency" and "maxFrequency". <br> <br> You can use the parameters "offset" and "limit" to paginate through large result sets. For convenience, the HTTP header "Link" is set on the response to provide links to "first", "self", "next", "prev" and "last" pages of results (depending on the context). For example, if the result set contains 50 results and the parameter "limit" is set to 25, the Links header will contain an URL for the first 25 results and the next 25 results. <br> <br> Some libraries such as python\'s `requests` can parse the header automatically and offer a convenient way of iterating through the results. For example:\n```python def get_all_results(url):\n    while url:\n        r = requests.get(url)\n        r.raise_for_status()\n        for item in r.json()[\'results\']:\n          yield item\n        url = r.links.get(\'next\', {}).get(\'url\')\n```\n',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        source_lang: v.optional(v.string(), 'en'),
        corpus: v.optional(v.optional(v.string(), 'nmc')),
        wordform: v.optional(v.string()),
        trueCase: v.optional(v.string()),
        lemma: v.optional(v.optional(v.string(), 'test')),
        lexicalCategory: v.optional(v.string()),
        grammaticalFeatures: v.optional(v.string()),
        sort: v.optional(v.string()),
        collate: v.optional(v.string()),
        minFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        maxFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        minNormalizedFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        maxNormalizedFrequency: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        offset: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '0',
          ),
        ),
        limit: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            '100',
          ),
        ),
      }),
    )
    .output(StatsWordResultListSchema),
  getWordlistSourceLangFiltersAdvanced: oc
    .route({
      method: 'GET',
      path: '/wordlist/{source_lang}/{filters_advanced}',
      tags: ['Wordlist'],
      summary: 'Retrieve list of words for category with advanced options',
      description:
        'Use this to apply more complex filters to the [list of words](documentation/glossary?term=wordlist). For example, you may only want to filter out words for which all [senses](documentation/glossary?term=sense) match the filter, or only its \'prime sense\'. You can also filter by word length or match by substring (prefix). \n\n  <div id="wordlist_advanced"></div>\n',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        source_lang: v.picklist(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
        filters_advanced: v.optional(v.string(), 'lexicalCategory=Noun;domains=sport'),
        exclude: v.optional(v.string()),
        exclude_senses: v.optional(v.string()),
        exclude_prime_senses: v.optional(v.string()),
        word_length: v.optional(v.optional(v.string(), '>5,<10')),
        prefix: v.optional(v.optional(v.string(), 'goal')),
        exact: v.optional(v.optional(v.union([v.literal('false'), v.literal('true')]), 'false')),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(WordlistSchema),
  getWordlistSourceLangFiltersBasic: oc
    .route({
      method: 'GET',
      path: '/wordlist/{source_lang}/{filters_basic}',
      tags: ['Wordlist'],
      summary: 'Retrieve a list of words in a category',
      description:
        '\nUse this to retrieve a [list of words](documentation/glossary?term=wordlist) for particular [domain](documentation/glossary?term=domain), [lexical category](documentation/glossary?term=lexicalcategory), [register](documentation/glossary?term=registers) and/or [region](documentation/glossary?term=regions). View the full list of possible filters using the filters Utility endpoint.  The response only includes [headwords](documentation/glossary?term=headword), not all their possible [inflections](documentation/glossary?term=inflection). If you require a full [wordlist](documentation/glossary?term=wordlist) including [inflected forms](documentation/glossary?term=inflection), contact us and we can help.\n\n  <div id="wordlist"></div>\n',
      successDescription: 'Successful response.',
    })
    .input(
      v.object({
        source_lang: v.picklist(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu']),
        filters_basic: v.optional(v.string(), 'registers=Rare;domains=Art'),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(WordlistSchema),
}

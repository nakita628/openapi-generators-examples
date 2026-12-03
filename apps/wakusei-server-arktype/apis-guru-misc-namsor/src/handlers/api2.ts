import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  APIClassifierTaxonomyOutSchema,
  APIClassifiersStatusOutSchema,
  APIKeyOutSchema,
  APIPeriodUsageOutSchema,
  APIServicesOutSchema,
  APIUsageAggregatedOutSchema,
  APIUsageHistoryOutSchema,
  BatchCorridorInSchema,
  BatchCorridorOutSchema,
  BatchFirstLastNameDiasporaedOutSchema,
  BatchFirstLastNameGenderInSchema,
  BatchFirstLastNameGenderedOutSchema,
  BatchFirstLastNameGeoInSchema,
  BatchFirstLastNameGeoSubclassificationOutSchema,
  BatchFirstLastNameGeoZippedInSchema,
  BatchFirstLastNameInSchema,
  BatchFirstLastNameOriginedOutSchema,
  BatchFirstLastNamePhoneCodedOutSchema,
  BatchFirstLastNamePhoneNumberGeoInSchema,
  BatchFirstLastNamePhoneNumberInSchema,
  BatchFirstLastNameUSRaceEthnicityOutSchema,
  BatchMatchPersonalFirstLastNameInSchema,
  BatchNameGeoInSchema,
  BatchNameInSchema,
  BatchNameMatchCandidatesOutSchema,
  BatchNameMatchedOutSchema,
  BatchPersonalNameCastegroupOutSchema,
  BatchPersonalNameGenderedOutSchema,
  BatchPersonalNameGeoInSchema,
  BatchPersonalNameGeoOutSchema,
  BatchPersonalNameGeoSubdivisionInSchema,
  BatchPersonalNameInSchema,
  BatchPersonalNameParsedOutSchema,
  BatchPersonalNameReligionedOutSchema,
  BatchPersonalNameSubdivisionInSchema,
  BatchProperNounCategorizedOutSchema,
  CorridorOutSchema,
  FeedbackLoopOutSchema,
  FirstLastNameDiasporaedOutSchema,
  FirstLastNameGenderedOutSchema,
  FirstLastNameGeoSubclassificationOutSchema,
  FirstLastNameOriginedOutSchema,
  FirstLastNamePhoneCodedOutSchema,
  FirstLastNameUSRaceEthnicityOutSchema,
  NameMatchCandidatesOutSchema,
  NameMatchedOutSchema,
  PersonalNameCastegroupOutSchema,
  PersonalNameGenderedOutSchema,
  PersonalNameGeoOutSchema,
  PersonalNameParsedOutSchema,
  PersonalNameReligionedOutSchema,
  ProperNounCategorizedOutSchema,
  RegionOutSchema,
  SoftwareVersionOutSchema,
} from '../components'

export const getApi2JsonAnonymizeSourceAnonymizedToken = os
  .route({
    method: 'GET',
    path: '/api2/json/anonymize/{source}/{anonymized}/{token}',
    tags: ['admin'],
    summary: 'Activate/deactivate anonymization for a source.',
    successDescription: 'Anonymization of a source.',
  })
  .input(
    type({
      source: type('string'),
      anonymized: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      token: type('string'),
    }),
  )
  .output(APIKeyOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonApiKeyInfo = os
  .route({
    method: 'GET',
    path: '/api2/json/apiKeyInfo',
    tags: ['admin'],
    summary: 'Read API Key info.',
    successDescription: 'Read API Key (uncached, i.e. DB read)',
  })
  .output(APIKeyOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonApiServices = os
  .route({
    method: 'GET',
    path: '/api2/json/apiServices',
    tags: ['admin'],
    summary:
      'List of classification services and usage cost in Units per classification (default is 1=ONE Unit). Some API endpoints (ex. Corridor) combine multiple classifiers.',
    successDescription: 'Available services',
  })
  .output(APIServicesOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonApiStatus = os
  .route({
    method: 'GET',
    path: '/api2/json/apiStatus',
    tags: ['admin'],
    summary:
      'Prints the current status of the classifiers. A classifier name in apiStatus corresponds to a service name in apiServices.',
    successDescription: 'Available classifiers and status',
  })
  .output(APIClassifiersStatusOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonApiUsage = os
  .route({
    method: 'GET',
    path: '/api2/json/apiUsage',
    tags: ['admin'],
    summary: 'Print current API usage.',
    successDescription: 'Print current API usage.',
  })
  .output(APIPeriodUsageOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonApiUsageHistory = os
  .route({
    method: 'GET',
    path: '/api2/json/apiUsageHistory',
    tags: ['admin'],
    summary: 'Print historical API usage.',
    successDescription: 'Print historical API usage (NB. new output format form v2.0.15)',
  })
  .output(APIUsageHistoryOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonApiUsageHistoryAggregate = os
  .route({
    method: 'GET',
    path: '/api2/json/apiUsageHistoryAggregate',
    tags: ['admin'],
    summary: 'Print historical API usage (in an aggregated view, by service, by day/hour/min).',
    successDescription: 'Print historical API usage.',
  })
  .output(APIUsageAggregatedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFull = os
  .route({
    method: 'GET',
    path: '/api2/json/castegroupIndianFull/{subDivisionIso31662}/{personalNameFull}',
    tags: ['indian'],
    summary:
      '[USES 10 UNITS PER NAME] Infer the likely Indian name castegroup of a personal full name.',
    successDescription: 'A castegroup-coded name.',
  })
  .input(type({ subDivisionIso31662: type('string'), personalNameFull: type('string') }))
  .output(PersonalNameCastegroupOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonCastegroupIndianFullBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/castegroupIndianFullBatch',
    tags: ['indian'],
    summary:
      '[USES 10 UNITS PER NAME] Infer the likely Indian name castegroup of up to 100 personal full names. ',
    successDescription: 'A list of castegroup-coded names.',
  })
  .input(BatchPersonalNameSubdivisionInSchema)
  .output(BatchPersonalNameCastegroupOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatin = os
  .route({
    method: 'GET',
    path: '/api2/json/chineseNameCandidates/{chineseSurnameLatin}/{chineseGivenNameLatin}',
    tags: ['chinese'],
    summary: 'Identify Chinese name candidates, based on the romanized name ex. Wang Xiaoming',
    successDescription: 'A romanized name.',
  })
  .input(type({ chineseSurnameLatin: type('string'), chineseGivenNameLatin: type('string') }))
  .output(NameMatchCandidatesOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonChineseNameCandidatesBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/chineseNameCandidatesBatch',
    tags: ['chinese'],
    summary:
      'Identify Chinese name candidates, based on the romanized name (firstName = chineseGivenName; lastName=chineseSurname), ex. Wang Xiaoming',
    successDescription: 'A list of genderized names.',
  })
  .input(BatchFirstLastNameInSchema)
  .output(BatchNameMatchCandidatesOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonChineseNameCandidatesGenderBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/chineseNameCandidatesGenderBatch',
    tags: ['chinese'],
    summary:
      'Identify Chinese name candidates, based on the romanized name (firstName = chineseGivenName; lastName=chineseSurname) ex. Wang Xiaoming.',
    successDescription: 'A list of genderized names.',
  })
  .input(BatchFirstLastNameGenderInSchema)
  .output(BatchNameMatchCandidatesOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGender =
  os
    .route({
      method: 'GET',
      path: '/api2/json/chineseNameGenderCandidates/{chineseSurnameLatin}/{chineseGivenNameLatin}/{knownGender}',
      tags: ['chinese'],
      summary:
        "Identify Chinese name candidates, based on the romanized name ex. Wang Xiaoming - having a known gender ('male' or 'female')",
      successDescription: 'A romanized name.',
    })
    .input(
      type({
        chineseSurnameLatin: type('string'),
        chineseGivenNameLatin: type('string'),
        knownGender: type('string'),
      }),
    )
    .output(NameMatchCandidatesOutSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseName = os
  .route({
    method: 'GET',
    path: '/api2/json/chineseNameMatch/{chineseSurnameLatin}/{chineseGivenNameLatin}/{chineseName}',
    tags: ['chinese'],
    summary:
      'Return a score for matching Chinese name ex. 王晓明 with a romanized name ex. Wang Xiaoming',
    successDescription: 'A romanized name.',
  })
  .input(
    type({
      chineseSurnameLatin: type('string'),
      chineseGivenNameLatin: type('string'),
      chineseName: type('string'),
    }),
  )
  .output(NameMatchedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonChineseNameMatchBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/chineseNameMatchBatch',
    tags: ['chinese'],
    summary:
      'Identify Chinese name candidates, based on the romanized name (firstName = chineseGivenName; lastName=chineseSurname), ex. Wang Xiaoming',
    successDescription: 'A list of genderized names.',
  })
  .input(BatchMatchPersonalFirstLastNameInSchema)
  .output(BatchNameMatchedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameTo =
  os
    .route({
      method: 'GET',
      path: '/api2/json/corridor/{countryIso2From}/{firstNameFrom}/{lastNameFrom}/{countryIso2To}/{firstNameTo}/{lastNameTo}',
      tags: ['personal'],
      summary:
        '[USES 20 UNITS PER NAME COUPLE] Infer several classifications for a cross border interaction between names (ex. remit, travel, intl com)',
      successDescription: 'Two classified names.',
    })
    .input(
      type({
        countryIso2From: type('string'),
        firstNameFrom: type('string'),
        lastNameFrom: type('string'),
        countryIso2To: type('string'),
        firstNameTo: type('string'),
        lastNameTo: type('string'),
      }),
    )
    .output(CorridorOutSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonCorridorBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/corridorBatch',
    tags: ['personal'],
    summary:
      '[USES 20 UNITS PER NAME PAIR] Infer several classifications for up to 100 cross border interaction between names (ex. remit, travel, intl com)',
    successDescription: 'A list of classified name pairs.',
  })
  .input(BatchCorridorInSchema)
  .output(BatchCorridorOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonCountryPersonalNameFull = os
  .route({
    method: 'GET',
    path: '/api2/json/country/{personalNameFull}',
    tags: ['personal'],
    summary:
      '[USES 10 UNITS PER NAME] Infer the likely country of residence of a personal full name, or one surname. Assumes names as they are in the country of residence OR the country of origin.',
    successDescription: 'A origined name.',
  })
  .input(type({ personalNameFull: type('string') }))
  .output(PersonalNameGeoOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonCountryBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/countryBatch',
    tags: ['personal'],
    summary:
      '[USES 10 UNITS PER NAME] Infer the likely country of residence of up to 100 personal full names, or surnames. Assumes names as they are in the country of residence OR the country of origin.',
    successDescription: 'A list of genderized names.',
  })
  .input(BatchPersonalNameInSchema)
  .output(BatchPersonalNameGeoOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonDiasporaCountryIso2FirstNameLastName = os
  .route({
    method: 'GET',
    path: '/api2/json/diaspora/{countryIso2}/{firstName}/{lastName}',
    tags: ['personal'],
    summary:
      '[USES 20 UNITS PER NAME] Infer the likely ethnicity/diaspora of a personal name, given a country of residence ISO2 code (ex. US, CA, AU, NZ etc.)',
    successDescription: 'A diaspora / ethnicity for given name and geography.',
  })
  .input(type({ countryIso2: type('string'), firstName: type('string'), lastName: type('string') }))
  .output(FirstLastNameDiasporaedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonDiasporaBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/diasporaBatch',
    tags: ['personal'],
    summary:
      '[USES 20 UNITS PER NAME] Infer the likely ethnicity/diaspora of up to 100 personal names, given a country of residence ISO2 code (ex. US, CA, AU, NZ etc.)',
    successDescription: 'A list of diaspora / ethnicity given a name and residency.',
  })
  .input(BatchFirstLastNameGeoInSchema)
  .output(BatchFirstLastNameDiasporaedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonGenderFirstName = os
  .route({
    method: 'GET',
    path: '/api2/json/gender/{firstName}',
    tags: ['personal'],
    summary:
      "Infer the likely gender of a just a fiven name, assuming default 'US' local context. Please use preferably full names and local geographic context for better accuracy.",
    successDescription: 'A genderized name.',
  })
  .input(type({ firstName: type('string') }))
  .output(FirstLastNameGenderedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonGenderFirstNameLastName = os
  .route({
    method: 'GET',
    path: '/api2/json/gender/{firstName}/{lastName}',
    tags: ['personal'],
    summary: 'Infer the likely gender of a name.',
    successDescription: 'A genderized name.',
  })
  .input(type({ firstName: type('string'), lastName: type('string') }))
  .output(FirstLastNameGenderedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonGenderBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/genderBatch',
    tags: ['personal'],
    summary:
      'Infer the likely gender of up to 100 names, detecting automatically the cultural context.',
    successDescription: 'A list of genderized names.',
  })
  .input(BatchFirstLastNameInSchema)
  .output(BatchFirstLastNameGenderedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonGenderChineseNameChineseName = os
  .route({
    method: 'GET',
    path: '/api2/json/genderChineseName/{chineseName}',
    tags: ['chinese'],
    summary: 'Infer the likely gender of a Chinese full name ex. 王晓明',
    successDescription: 'A genderized name.',
  })
  .input(type({ chineseName: type('string') }))
  .output(PersonalNameGenderedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonGenderChineseNameBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/genderChineseNameBatch',
    tags: ['chinese'],
    summary: 'Infer the likely gender of up to 100 full names ex. 王晓明',
    successDescription: 'A list of genderized names.',
  })
  .input(BatchPersonalNameInSchema)
  .output(BatchPersonalNameGenderedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatin = os
  .route({
    method: 'GET',
    path: '/api2/json/genderChineseNamePinyin/{chineseSurnameLatin}/{chineseGivenNameLatin}',
    tags: ['chinese'],
    summary: 'Infer the likely gender of a Chinese name in LATIN (Pinyin).',
    successDescription: 'A genderized name.',
  })
  .input(type({ chineseSurnameLatin: type('string'), chineseGivenNameLatin: type('string') }))
  .output(FirstLastNameGenderedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonGenderChineseNamePinyinBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/genderChineseNamePinyinBatch',
    tags: ['chinese'],
    summary: 'Infer the likely gender of up to 100 Chinese names in LATIN (Pinyin).',
    successDescription: 'A list of genderized names.',
  })
  .input(BatchFirstLastNameInSchema)
  .output(BatchFirstLastNameGenderedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonGenderFullFullName = os
  .route({
    method: 'GET',
    path: '/api2/json/genderFull/{fullName}',
    tags: ['personal'],
    summary: 'Infer the likely gender of a full name, ex. John H. Smith',
    successDescription: 'A genderized name.',
  })
  .input(type({ fullName: type('string') }))
  .output(PersonalNameGenderedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonGenderFullBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/genderFullBatch',
    tags: ['personal'],
    summary:
      'Infer the likely gender of up to 100 full names, detecting automatically the cultural context.',
    successDescription: 'A list of genderized names.',
  })
  .input(BatchPersonalNameInSchema)
  .output(BatchPersonalNameGenderedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonGenderFullGeoFullNameCountryIso2 = os
  .route({
    method: 'GET',
    path: '/api2/json/genderFullGeo/{fullName}/{countryIso2}',
    tags: ['personal'],
    summary: 'Infer the likely gender of a full name, given a local context (ISO2 country code).',
    successDescription: 'A genderized name.',
  })
  .input(type({ fullName: type('string'), countryIso2: type('string') }))
  .output(PersonalNameGenderedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonGenderFullGeoBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/genderFullGeoBatch',
    tags: ['personal'],
    summary:
      'Infer the likely gender of up to 100 full names, with a given cultural context (country ISO2 code).',
    successDescription: 'A list of genderized names.',
  })
  .input(BatchPersonalNameGeoInSchema)
  .output(BatchPersonalNameGenderedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonGenderGeoFirstNameLastNameCountryIso2 = os
  .route({
    method: 'GET',
    path: '/api2/json/genderGeo/{firstName}/{lastName}/{countryIso2}',
    tags: ['personal'],
    summary: 'Infer the likely gender of a name, given a local context (ISO2 country code).',
    successDescription: 'A genderized name.',
  })
  .input(type({ firstName: type('string'), lastName: type('string'), countryIso2: type('string') }))
  .output(FirstLastNameGenderedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonGenderGeoBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/genderGeoBatch',
    tags: ['personal'],
    summary:
      'Infer the likely gender of up to 100 names, each given a local context (ISO2 country code).',
    successDescription: 'A list of genderized names.',
  })
  .input(BatchFirstLastNameGeoInSchema)
  .output(BatchFirstLastNameGenderedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenName = os
  .route({
    method: 'GET',
    path: '/api2/json/genderJapaneseName/{japaneseSurname}/{japaneseGivenName}',
    tags: ['japanese'],
    summary: 'Infer the likely gender of a Japanese name in LATIN (Pinyin).',
    successDescription: 'A genderized name.',
  })
  .input(type({ japaneseSurname: type('string'), japaneseGivenName: type('string') }))
  .output(FirstLastNameGenderedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonGenderJapaneseNameBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/genderJapaneseNameBatch',
    tags: ['japanese'],
    summary: 'Infer the likely gender of up to 100 Japanese names in LATIN (Pinyin).',
    successDescription: 'A list of genderized names.',
  })
  .input(BatchFirstLastNameInSchema)
  .output(BatchFirstLastNameGenderedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonGenderJapaneseNameFullJapaneseName = os
  .route({
    method: 'GET',
    path: '/api2/json/genderJapaneseNameFull/{japaneseName}',
    tags: ['japanese'],
    summary: 'Infer the likely gender of a Japanese full name ex. 王晓明',
    successDescription: 'A genderized name.',
  })
  .input(type({ japaneseName: type('string') }))
  .output(PersonalNameGenderedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonGenderJapaneseNameFullBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/genderJapaneseNameFullBatch',
    tags: ['japanese'],
    summary: 'Infer the likely gender of up to 100 full names',
    successDescription: 'A list of genderized names.',
  })
  .input(BatchPersonalNameInSchema)
  .output(BatchPersonalNameGenderedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonJapaneseNameGenderKanjiCandidatesBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/japaneseNameGenderKanjiCandidatesBatch',
    tags: ['japanese'],
    summary:
      'Identify japanese name candidates in KANJI, based on the romanized name (firstName = japaneseGivenName; lastName=japaneseSurname) with KNOWN gender, ex. Yamamoto Sanae',
    successDescription: 'A list of genderized names.',
  })
  .input(BatchFirstLastNameGenderInSchema)
  .output(BatchNameMatchCandidatesOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatin = os
  .route({
    method: 'GET',
    path: '/api2/json/japaneseNameKanjiCandidates/{japaneseSurnameLatin}/{japaneseGivenNameLatin}',
    tags: ['japanese'],
    summary:
      'Identify japanese name candidates in KANJI, based on the romanized name ex. Yamamoto Sanae',
    successDescription: 'A romanized name.',
  })
  .input(type({ japaneseSurnameLatin: type('string'), japaneseGivenNameLatin: type('string') }))
  .output(NameMatchCandidatesOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGender =
  os
    .route({
      method: 'GET',
      path: '/api2/json/japaneseNameKanjiCandidates/{japaneseSurnameLatin}/{japaneseGivenNameLatin}/{knownGender}',
      tags: ['japanese'],
      summary:
        'Identify japanese name candidates in KANJI, based on the romanized name ex. Yamamoto Sanae - and a known gender.',
      successDescription: 'A romanized name.',
    })
    .input(
      type({
        japaneseSurnameLatin: type('string'),
        japaneseGivenNameLatin: type('string'),
        knownGender: type('string'),
      }),
    )
    .output(NameMatchCandidatesOutSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonJapaneseNameKanjiCandidatesBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/japaneseNameKanjiCandidatesBatch',
    tags: ['japanese'],
    summary:
      'Identify japanese name candidates in KANJI, based on the romanized name (firstName = japaneseGivenName; lastName=japaneseSurname), ex. Yamamoto Sanae',
    successDescription: 'A list of genderized names.',
  })
  .input(BatchFirstLastNameInSchema)
  .output(BatchNameMatchCandidatesOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanji = os
  .route({
    method: 'GET',
    path: '/api2/json/japaneseNameLatinCandidates/{japaneseSurnameKanji}/{japaneseGivenNameKanji}',
    tags: ['japanese'],
    summary: 'Romanize japanese name, based on the name in Kanji.',
    successDescription: 'A romanized name.',
  })
  .input(type({ japaneseSurnameKanji: type('string'), japaneseGivenNameKanji: type('string') }))
  .output(NameMatchCandidatesOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonJapaneseNameLatinCandidatesBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/japaneseNameLatinCandidatesBatch',
    tags: ['japanese'],
    summary: 'Romanize japanese names, based on the name in KANJI',
    successDescription: 'A list of genderized names.',
  })
  .input(BatchFirstLastNameInSchema)
  .output(BatchNameMatchCandidatesOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseName = os
  .route({
    method: 'GET',
    path: '/api2/json/japaneseNameMatch/{japaneseSurnameLatin}/{japaneseGivenNameLatin}/{japaneseName}',
    tags: ['japanese'],
    summary:
      'Return a score for matching Japanese name in KANJI ex. 山本 早苗 with a romanized name ex. Yamamoto Sanae',
    successDescription: 'A romanized name.',
  })
  .input(
    type({
      japaneseSurnameLatin: type('string'),
      japaneseGivenNameLatin: type('string'),
      japaneseName: type('string'),
    }),
  )
  .output(NameMatchedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonJapaneseNameMatchBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/japaneseNameMatchBatch',
    tags: ['japanese'],
    summary:
      'Return a score for matching a list of Japanese names in KANJI ex. 山本 早苗 with romanized names ex. Yamamoto Sanae',
    successDescription: 'A list of matched names.',
  })
  .input(BatchMatchPersonalFirstLastNameInSchema)
  .output(BatchNameMatchedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseName =
  os
    .route({
      method: 'GET',
      path: '/api2/json/japaneseNameMatchFeedbackLoop/{japaneseSurnameLatin}/{japaneseGivenNameLatin}/{japaneseName}',
      tags: ['japanese'],
      summary:
        '[CREDITS 1 UNIT] Feedback loop to better perform matching Japanese name in KANJI ex. 山本 早苗 with a romanized name ex. Yamamoto Sanae',
      successDescription: 'A romanized name.',
    })
    .input(
      type({
        japaneseSurnameLatin: type('string'),
        japaneseGivenNameLatin: type('string'),
        japaneseName: type('string'),
      }),
    )
    .output(FeedbackLoopOutSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonLearnableSourceLearnableToken = os
  .route({
    method: 'GET',
    path: '/api2/json/learnable/{source}/{learnable}/{token}',
    tags: ['admin'],
    summary: 'Activate/deactivate learning from a source.',
    successDescription: 'Set learning from source.',
  })
  .input(
    type({
      source: type('string'),
      learnable: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      token: type('string'),
    }),
  )
  .output(APIKeyOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonNameTypeProperNoun = os
  .route({
    method: 'GET',
    path: '/api2/json/nameType/{properNoun}',
    tags: ['general'],
    summary: 'Infer the likely type of a proper noun (personal name, brand name, place name etc.)',
    successDescription: 'A typed name.',
  })
  .input(type({ properNoun: type('string') }))
  .output(ProperNounCategorizedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonNameTypeBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/nameTypeBatch',
    tags: ['general'],
    summary:
      'Infer the likely common type of up to 100 proper nouns (personal name, brand name, place name etc.)',
    successDescription: 'A list of commonTypeized names.',
  })
  .input(BatchNameInSchema)
  .output(BatchProperNounCategorizedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonNameTypeGeoProperNounCountryIso2 = os
  .route({
    method: 'GET',
    path: '/api2/json/nameTypeGeo/{properNoun}/{countryIso2}',
    tags: ['general'],
    summary: 'Infer the likely type of a proper noun (personal name, brand name, place name etc.)',
    successDescription: 'A typed name.',
  })
  .input(type({ properNoun: type('string'), countryIso2: type('string') }))
  .output(ProperNounCategorizedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonNameTypeGeoBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/nameTypeGeoBatch',
    tags: ['general'],
    summary:
      'Infer the likely common type of up to 100 proper nouns (personal name, brand name, place name etc.)',
    successDescription: 'A list of commonTypeized names.',
  })
  .input(BatchNameGeoInSchema)
  .output(BatchProperNounCategorizedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonOriginFirstNameLastName = os
  .route({
    method: 'GET',
    path: '/api2/json/origin/{firstName}/{lastName}',
    tags: ['personal'],
    summary:
      "[USES 10 UNITS PER NAME] Infer the likely country of origin of a personal name. Assumes names as they are in the country of origin. For US, CA, AU, NZ and other melting-pots : use 'diaspora' instead.",
    successDescription: 'A origined name.',
  })
  .input(type({ firstName: type('string'), lastName: type('string') }))
  .output(FirstLastNameOriginedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonOriginBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/originBatch',
    tags: ['personal'],
    summary:
      '[USES 10 UNITS PER NAME] Infer the likely country of origin of up to 100 names, detecting automatically the cultural context.',
    successDescription: 'A list of genderized names.',
  })
  .input(BatchFirstLastNameInSchema)
  .output(BatchFirstLastNameOriginedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonParseChineseNameChineseName = os
  .route({
    method: 'GET',
    path: '/api2/json/parseChineseName/{chineseName}',
    tags: ['chinese'],
    summary:
      'Infer the likely first/last name structure of a name, ex. 王晓明 -> 王(surname) 晓明(given name)',
    successDescription: 'A origined name.',
  })
  .input(type({ chineseName: type('string') }))
  .output(PersonalNameParsedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonParseChineseNameBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/parseChineseNameBatch',
    tags: ['chinese'],
    summary:
      'Infer the likely first/last name structure of a name, ex. 王晓明 -> 王(surname) 晓明(given name).',
    successDescription: 'A list of parsed names.',
  })
  .input(BatchPersonalNameInSchema)
  .output(BatchPersonalNameParsedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonParseJapaneseNameJapaneseName = os
  .route({
    method: 'GET',
    path: '/api2/json/parseJapaneseName/{japaneseName}',
    tags: ['japanese'],
    summary:
      'Infer the likely first/last name structure of a name, ex. 山本 早苗 or Yamamoto Sanae',
    successDescription: 'A origined name.',
  })
  .input(type({ japaneseName: type('string') }))
  .output(PersonalNameParsedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonParseJapaneseNameBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/parseJapaneseNameBatch',
    tags: ['japanese'],
    summary:
      'Infer the likely first/last name structure of a name, ex. 山本 早苗 or Yamamoto Sanae ',
    successDescription: 'A list of parsed names.',
  })
  .input(BatchPersonalNameInSchema)
  .output(BatchPersonalNameParsedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonParseNameNameFull = os
  .route({
    method: 'GET',
    path: '/api2/json/parseName/{nameFull}',
    tags: ['personal'],
    summary:
      'Infer the likely first/last name structure of a name, ex. John Smith or SMITH, John or SMITH; John. ',
    successDescription: 'A origined name.',
  })
  .input(type({ nameFull: type('string') }))
  .output(PersonalNameParsedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonParseNameNameFullCountryIso2 = os
  .route({
    method: 'GET',
    path: '/api2/json/parseName/{nameFull}/{countryIso2}',
    tags: ['personal'],
    summary:
      'Infer the likely first/last name structure of a name, ex. John Smith or SMITH, John or SMITH; John. For better accuracy, provide a geographic context.',
    successDescription: 'A origined name.',
  })
  .input(type({ nameFull: type('string'), countryIso2: type('string') }))
  .output(PersonalNameParsedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonParseNameBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/parseNameBatch',
    tags: ['personal'],
    summary:
      'Infer the likely first/last name structure of a name, ex. John Smith or SMITH, John or SMITH; John.',
    successDescription: 'A list of parsed names.',
  })
  .input(BatchPersonalNameInSchema)
  .output(BatchPersonalNameParsedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonParseNameGeoBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/parseNameGeoBatch',
    tags: ['personal'],
    summary:
      'Infer the likely first/last name structure of a name, ex. John Smith or SMITH, John or SMITH; John. Giving a local context improves precision. ',
    successDescription: 'A list of parsed names.',
  })
  .input(BatchPersonalNameGeoInSchema)
  .output(BatchPersonalNameParsedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonPhoneCodeFirstNameLastNamePhoneNumber = os
  .route({
    method: 'GET',
    path: '/api2/json/phoneCode/{firstName}/{lastName}/{phoneNumber}',
    tags: ['social'],
    summary:
      '[USES 11 UNITS PER NAME] Infer the likely country and phone prefix, given a personal name and formatted / unformatted phone number.',
    successDescription: 'A name with country and phone code.',
  })
  .input(type({ firstName: type('string'), lastName: type('string'), phoneNumber: type('string') }))
  .output(FirstLastNamePhoneCodedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonPhoneCodeBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/phoneCodeBatch',
    tags: ['social'],
    summary:
      '[USES 11 UNITS PER NAME] Infer the likely country and phone prefix, of up to 100 personal names, detecting automatically the local context given a name and formatted / unformatted phone number.',
    successDescription: 'A list of genderized names.',
  })
  .input(BatchFirstLastNamePhoneNumberInSchema)
  .output(BatchFirstLastNamePhoneCodedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2 = os
  .route({
    method: 'GET',
    path: '/api2/json/phoneCodeGeo/{firstName}/{lastName}/{phoneNumber}/{countryIso2}',
    tags: ['social'],
    summary:
      '[USES 11 UNITS PER NAME] Infer the likely phone prefix, given a personal name and formatted / unformatted phone number, with a local context (ISO2 country of residence).',
    successDescription: 'A name with country and phone code.',
  })
  .input(
    type({
      firstName: type('string'),
      lastName: type('string'),
      phoneNumber: type('string'),
      countryIso2: type('string'),
    }),
  )
  .output(FirstLastNamePhoneCodedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonPhoneCodeGeoBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/phoneCodeGeoBatch',
    tags: ['social'],
    summary:
      '[USES 11 UNITS PER NAME] Infer the likely country and phone prefix, of up to 100 personal names, with a local context (ISO2 country of residence).',
    successDescription: 'A list of genderized names.',
  })
  .input(BatchFirstLastNamePhoneNumberGeoInSchema)
  .output(BatchFirstLastNamePhoneCodedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2 =
  os
    .route({
      method: 'GET',
      path: '/api2/json/phoneCodeGeoFeedbackLoop/{firstName}/{lastName}/{phoneNumber}/{phoneNumberE164}/{countryIso2}',
      tags: ['social'],
      summary:
        '[CREDITS 1 UNIT] Feedback loop to better infer the likely phone prefix, given a personal name and formatted / unformatted phone number, with a local context (ISO2 country of residence).',
      successDescription: 'A name with country and phone code.',
    })
    .input(
      type({
        firstName: type('string'),
        lastName: type('string'),
        phoneNumber: type('string'),
        phoneNumberE164: type('string'),
        countryIso2: type('string'),
      }),
    )
    .output(FirstLastNamePhoneCodedOutSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonPinyinChineseNameChineseName = os
  .route({
    method: 'GET',
    path: '/api2/json/pinyinChineseName/{chineseName}',
    tags: ['chinese'],
    summary:
      'Romanize the Chinese name to Pinyin, ex. 王晓明 -> Wang (surname) Xiaoming (given name)',
    successDescription: 'A pinyin name.',
  })
  .input(type({ chineseName: type('string') }))
  .output(PersonalNameParsedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonPinyinChineseNameBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/pinyinChineseNameBatch',
    tags: ['chinese'],
    summary:
      'Romanize a list of Chinese name to Pinyin, ex. 王晓明 -> Wang (surname) Xiaoming (given name).',
    successDescription: 'A list of Pinyin names.',
  })
  .input(BatchPersonalNameInSchema)
  .output(BatchPersonalNameParsedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonRegions = os
  .route({
    method: 'GET',
    path: '/api2/json/regions',
    tags: ['admin'],
    summary: 'Print basic source statistics.',
    successDescription: 'List of countries and regions.',
  })
  .output(RegionOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFull = os
  .route({
    method: 'GET',
    path: '/api2/json/religionFull/{countryIso2}/{subDivisionIso31662}/{personalNameFull}',
    tags: ['personal'],
    summary:
      '[USES 10 UNITS PER NAME] Infer the likely religion of a personal full name. NB: only for INDIA (as of current version).',
    successDescription: 'A religion-coded name.',
  })
  .input(
    type({
      countryIso2: type('string'),
      subDivisionIso31662: type('string'),
      personalNameFull: type('string'),
    }),
  )
  .output(PersonalNameReligionedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonReligionFullBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/religionFullBatch',
    tags: ['personal'],
    summary:
      '[USES 10 UNITS PER NAME] Infer the likely religion of up to 100 personal full names. NB: only for India as of currently.',
    successDescription: 'A list of religion-coded names.',
  })
  .input(BatchPersonalNameGeoSubdivisionInSchema)
  .output(BatchPersonalNameReligionedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFull = os
  .route({
    method: 'GET',
    path: '/api2/json/religionIndianFull/{subDivisionIso31662}/{personalNameFull}',
    tags: ['indian'],
    summary:
      '[USES 10 UNITS PER NAME] Infer the likely religion of a personal Indian full name, provided the Indian state or Union territory (NB/ this can be inferred using the subclassification endpoint).',
    successDescription: 'A religion-coded name.',
  })
  .input(type({ subDivisionIso31662: type('string'), personalNameFull: type('string') }))
  .output(PersonalNameReligionedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonReligionIndianFullBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/religionIndianFullBatch',
    tags: ['indian'],
    summary:
      '[USES 10 UNITS PER NAME] Infer the likely religion of up to 100 personal full Indian names, provided the subclassification at State or Union territory level (NB/ can be inferred using the subclassification endpoint).',
    successDescription: 'A list of religion-coded names.',
  })
  .input(BatchPersonalNameSubdivisionInSchema)
  .output(BatchPersonalNameReligionedOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonSoftwareVersion = os
  .route({
    method: 'GET',
    path: '/api2/json/softwareVersion',
    tags: ['admin'],
    summary: 'Get the current software version',
    successDescription: 'The current software version',
  })
  .output(SoftwareVersionOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonSubclassificationCountryIso2FirstNameLastName = os
  .route({
    method: 'GET',
    path: '/api2/json/subclassification/{countryIso2}/{firstName}/{lastName}',
    tags: ['personal'],
    summary:
      "[USES 10 UNITS PER NAME] Infer the likely origin of a name at a country subclassification level (state or regeion). Initially, this is only supported for India (ISO2 code 'IN').",
    successDescription: 'A classified name at a sub-country level.',
  })
  .input(type({ countryIso2: type('string'), firstName: type('string'), lastName: type('string') }))
  .output(FirstLastNameGeoSubclassificationOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonSubclassificationBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/subclassificationBatch',
    tags: ['personal'],
    summary:
      "[USES 10 UNITS PER NAME] Infer the likely origin of a list of up to 100 names at a country subclassification level (state or regeion). Initially, this is only supported for India (ISO2 code 'IN').",
    successDescription: 'A list of classified names at a sub-country level.',
  })
  .input(BatchFirstLastNameGeoInSchema)
  .output(BatchFirstLastNameGeoSubclassificationOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonSubclassificationIndianFirstNameLastName = os
  .route({
    method: 'GET',
    path: '/api2/json/subclassificationIndian/{firstName}/{lastName}',
    tags: ['indian'],
    summary:
      '[USES 10 UNITS PER NAME] Infer the likely Indian state of Union territory according to ISO 3166-2:IN based on the name.',
    successDescription: 'A classified name at a sub-country level.',
  })
  .input(type({ firstName: type('string'), lastName: type('string') }))
  .output(FirstLastNameGeoSubclassificationOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonSubclassificationIndianBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/subclassificationIndianBatch',
    tags: ['indian'],
    summary:
      '[USES 10 UNITS PER NAME] Infer the likely Indian state of Union territory according to ISO 3166-2:IN based on a list of up to 100 names.',
    successDescription: 'A list of classified names at a subcountry level.',
  })
  .input(BatchFirstLastNameGeoInSchema)
  .output(BatchFirstLastNameGeoSubclassificationOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonTaxonomyClassesClassifierName = os
  .route({
    method: 'GET',
    path: '/api2/json/taxonomyClasses/{classifierName}',
    tags: ['admin'],
    summary: 'Print the taxonomy classes valid for the given classifier.',
    successDescription: 'Available plans',
  })
  .input(type({ classifierName: type('string') }))
  .output(APIClassifierTaxonomyOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonUsRaceEthnicityFirstNameLastName = os
  .route({
    method: 'GET',
    path: '/api2/json/usRaceEthnicity/{firstName}/{lastName}',
    tags: ['personal'],
    summary:
      "[USES 10 UNITS PER NAME] Infer a US resident's likely race/ethnicity according to US Census taxonomy W_NL (white, non latino), HL (hispano latino),  A (asian, non latino), B_NL (black, non latino). Optionally add header X-OPTION-USRACEETHNICITY-TAXONOMY: USRACEETHNICITY-6CLASSES for two additional classes, AI_AN (American Indian or Alaskan Native) and PI (Pacific Islander).",
    successDescription:
      "a US resident's likely race/ethnicity : W_NL (white, non latino), HL (hispano latino),  A (asian, non latino), B_NL (black, non latino), AI_AN (American Indian or Alaskan Native*) and PI (Pacific Islander*). *optionally",
  })
  .input(type({ firstName: type('string'), lastName: type('string') }))
  .output(FirstLastNameUSRaceEthnicityOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonUsRaceEthnicityBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/usRaceEthnicityBatch',
    tags: ['personal'],
    summary:
      "[USES 10 UNITS PER NAME] Infer up-to 100 US resident's likely race/ethnicity according to US Census taxonomy. Output is W_NL (white, non latino), HL (hispano latino),  A (asian, non latino), B_NL (black, non latino). Optionally add header X-OPTION-USRACEETHNICITY-TAXONOMY: USRACEETHNICITY-6CLASSES for two additional classes, AI_AN (American Indian or Alaskan Native) and PI (Pacific Islander).",
    successDescription:
      "A list of US resident's likely race/ethnicity. W_NL (white, non latino), HL (hispano latino),  A (asian, non latino), B_NL (black, non latino), AI_AN (American Indian or Alaskan Native*) and PI (Pacific Islander*). *optionally",
  })
  .input(BatchFirstLastNameGeoInSchema)
  .output(BatchFirstLastNameUSRaceEthnicityOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5Code = os
  .route({
    method: 'GET',
    path: '/api2/json/usRaceEthnicityZIP5/{firstName}/{lastName}/{zip5Code}',
    tags: ['personal'],
    summary:
      "[USES 10 UNITS PER NAME] Infer a US resident's likely race/ethnicity according to US Census taxonomy, using (optional) ZIP5 code info. Output is W_NL (white, non latino), HL (hispano latino),  A (asian, non latino), B_NL (black, non latino). Optionally add header X-OPTION-USRACEETHNICITY-TAXONOMY: USRACEETHNICITY-6CLASSES for two additional classes, AI_AN (American Indian or Alaskan Native) and PI (Pacific Islander).",
    successDescription:
      "a US resident's likely race/ethnicity : W_NL (white, non latino), HL (hispano latino),  A (asian, non latino), B_NL (black, non latino), AI_AN (American Indian or Alaskan Native*) and PI (Pacific Islander*). *optionally",
  })
  .input(type({ firstName: type('string'), lastName: type('string'), zip5Code: type('string') }))
  .output(FirstLastNameUSRaceEthnicityOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApi2JsonUsZipRaceEthnicityBatch = os
  .route({
    method: 'POST',
    path: '/api2/json/usZipRaceEthnicityBatch',
    tags: ['personal'],
    summary:
      "[USES 10 UNITS PER NAME] Infer up-to 100 US resident's likely race/ethnicity according to US Census taxonomy, with (optional) ZIP code. Output is W_NL (white, non latino), HL (hispano latino),  A (asian, non latino), B_NL (black, non latino). Optionally add header X-OPTION-USRACEETHNICITY-TAXONOMY: USRACEETHNICITY-6CLASSES for two additional classes, AI_AN (American Indian or Alaskan Native) and PI (Pacific Islander).",
    successDescription:
      "A list of US resident's likely race/ethnicity. W_NL (white, non latino), HL (hispano latino),  A (asian, non latino), B_NL (black, non latino), AI_AN (American Indian or Alaskan Native*) and PI (Pacific Islander*). *optionally",
  })
  .input(BatchFirstLastNameGeoZippedInSchema)
  .output(BatchFirstLastNameUSRaceEthnicityOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

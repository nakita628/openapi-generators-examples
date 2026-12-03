import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CaseTypeSchema,
  IdTypeSchema,
  LoremTypeSchema,
  NameTypeSchema,
  TextActionTypeSchema,
  TextDtoSchema,
  TextTypeSchema,
} from '../components'

export const getApiCard = os
  .route({
    method: 'GET',
    path: '/api/Card',
    tags: ['Card'],
    summary: 'Get Card',
    successDescription: 'Success',
  })
  .input(v.object({ type: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCardTypes = os
  .route({
    method: 'GET',
    path: '/api/Card/Types',
    tags: ['Card'],
    summary: 'Get available card types',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFinanceCountries = os
  .route({
    method: 'GET',
    path: '/api/Finance/Countries',
    tags: ['Finance'],
    summary: 'Get available countries',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFinanceCryptoAddress = os
  .route({
    method: 'GET',
    path: '/api/Finance/CryptoAddress',
    tags: ['Finance'],
    summary: 'Get crypto address',
    successDescription: 'Success',
  })
  .input(v.object({ cryptoType: v.optional(v.pipe(v.string(), v.maxCodePoints(100))) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFinanceCryptoAddressTypes = os
  .route({
    method: 'GET',
    path: '/api/Finance/CryptoAddress/Types',
    tags: ['Finance'],
    summary: 'Get available crypto types',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFinanceIbanCountryCode = os
  .route({
    method: 'GET',
    path: '/api/Finance/Iban/{countryCode}',
    tags: ['Finance'],
    summary: 'Get IBAN by countryCode',
    successDescription: 'Success',
  })
  .input(v.object({ countryCode: v.pipe(v.string(), v.maxCodePoints(2)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFinanceVatValidator = os
  .route({
    method: 'POST',
    path: '/api/Finance/Vat/Validator',
    tags: ['Finance'],
    successDescription: 'Success',
  })
  .input(v.object({ country: v.string(), vat: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMiscCultures = os
  .route({
    method: 'GET',
    path: '/api/Misc/Cultures',
    tags: ['Misc'],
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMiscRandomAddress = os
  .route({
    method: 'GET',
    path: '/api/Misc/Random-Address',
    tags: ['Misc'],
    successDescription: 'Success',
  })
  .input(
    v.object({
      number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(1000),
      ),
      culture: v.optional(v.optional(v.pipe(v.string(), v.maxCodePoints(100)), 'en')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiName = os
  .route({
    method: 'GET',
    path: '/api/Name',
    tags: ['Name'],
    summary: 'Get name',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nameType: NameTypeSchema,
      quantity: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 5000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(5000),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiNameBrandName = os
  .route({
    method: 'POST',
    path: '/api/Name/BrandName',
    tags: ['Name'],
    summary: 'Generate brand name suggestions',
    successDescription: 'Success',
  })
  .input(v.object({ startingWords: v.pipe(v.string(), v.maxCodePoints(100)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiNameBusinessName = os
  .route({
    method: 'POST',
    path: '/api/Name/BusinessName',
    tags: ['Name'],
    summary: 'Get business names for a specific culture',
    successDescription: 'Success',
  })
  .input(
    v.object({
      number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(1000),
      ),
      cultureCode: v.optional(v.optional(v.string(), 'en_US')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNameCultures = os
  .route({
    method: 'GET',
    path: '/api/Name/Cultures',
    tags: ['Name'],
    summary: 'Get available cultures',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNameSuggestions = os
  .route({
    method: 'GET',
    path: '/api/Name/Suggestions',
    tags: ['Name'],
    summary: 'Get business name suggestions',
    successDescription: 'Success',
  })
  .input(v.object({ startingWords: v.pipe(v.string(), v.maxCodePoints(100)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPhoneCountries = os
  .route({
    method: 'GET',
    path: '/api/Phone/Countries',
    tags: ['Phone'],
    summary: 'Get available countries',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPhoneGenerate = os
  .route({
    method: 'GET',
    path: '/api/Phone/Generate',
    tags: ['Phone'],
    summary: 'Get bulk telephone numbers for a country',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CountryCode: v.pipe(v.string(), v.maxCodePoints(2)),
      Quantity: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(1000),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPhoneIMEI = os
  .route({
    method: 'GET',
    path: '/api/Phone/IMEI',
    tags: ['Phone'],
    summary: 'Get bulk imeis',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Quantity: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(1000),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPhoneValidate = os
  .route({
    method: 'GET',
    path: '/api/Phone/Validate',
    tags: ['Phone'],
    summary: 'Validate a phone number',
    successDescription: 'Success',
  })
  .input(
    v.object({
      telephone: v.pipe(v.string(), v.maxCodePoints(25)),
      CountryCode: v.optional(v.pipe(v.string(), v.maxCodePoints(2))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSocialNumber = os
  .route({
    method: 'GET',
    path: '/api/SocialNumber',
    tags: ['SocialNumber'],
    summary: 'Generate a social security number',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSocialNumber = os
  .route({
    method: 'POST',
    path: '/api/SocialNumber',
    tags: ['SocialNumber'],
    summary: 'Validate VAT/identity numbers',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idType: IdTypeSchema,
      country: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
      number: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTextHumanize = os
  .route({
    method: 'POST',
    path: '/api/Text/Humanize',
    tags: ['Text'],
    summary: 'Humanize text',
    successDescription: 'Success',
  })
  .input(TextDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTextLoremIpsum = os
  .route({
    method: 'GET',
    path: '/api/Text/LoremIpsum',
    tags: ['Text'],
    summary: 'Generate lorem ipsum',
    successDescription: 'Success',
  })
  .input(
    v.object({
      loremType: LoremTypeSchema,
      type: TextTypeSchema,
      number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTextPassword = os
  .route({
    method: 'GET',
    path: '/api/Text/Password',
    tags: ['Text'],
    summary: 'Generate password',
    successDescription: 'Success',
  })
  .input(
    v.object({
      length: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 3, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(3),
        v.maxValue(250),
      ),
      hasDigits: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hasUppercase: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hasSpecial: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTextReview = os
  .route({
    method: 'POST',
    path: '/api/Text/Review',
    tags: ['Text'],
    summary: 'Get reviews (max quantity=500)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      product: v.pipe(v.string(), v.maxCodePoints(50)),
      quantity: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(500),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTextTransform = os
  .route({
    method: 'POST',
    path: '/api/Text/Transform',
    tags: ['Text'],
    summary: 'Transform text',
    successDescription: 'Success',
  })
  .input(
    v.object({
      textActionType: TextActionTypeSchema,
      caseType: v.optional(CaseTypeSchema),
      find: v.optional(v.string()),
      replace: v.optional(v.string()),
      text: v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

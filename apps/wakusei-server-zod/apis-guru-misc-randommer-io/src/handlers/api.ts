import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ type: z.string().exactOptional() }))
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
  .input(z.object({ cryptoType: z.string().max(100).exactOptional() }))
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
  .input(z.object({ countryCode: z.string().max(2) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFinanceVatValidator = os
  .route({
    method: 'POST',
    path: '/api/Finance/Vat/Validator',
    tags: ['Finance'],
    successDescription: 'Success',
  })
  .input(z.object({ country: z.string(), vat: z.string() }))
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
    z.object({
      number: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      ),
      culture: z.string().max(100).default('en').exactOptional(),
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
    z.object({
      nameType: NameTypeSchema,
      quantity: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(5000),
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
  .input(z.object({ startingWords: z.string().max(100) }))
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
    z.object({
      number: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      ),
      cultureCode: z.string().default('en_US').exactOptional(),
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
  .input(z.object({ startingWords: z.string().max(100) }))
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
    z.object({
      CountryCode: z.string().max(2),
      Quantity: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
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
    z.object({
      Quantity: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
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
    z.object({ telephone: z.string().max(25), CountryCode: z.string().max(2).exactOptional() }),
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
    z.object({
      idType: IdTypeSchema,
      country: z.string().min(1).max(2),
      number: z.string().min(1).max(100),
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
    z.object({
      loremType: LoremTypeSchema,
      type: TextTypeSchema,
      number: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(2147483647),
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
    z.object({
      length: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(3).max(250),
      ),
      hasDigits: z.stringbool(),
      hasUppercase: z.stringbool(),
      hasSpecial: z.stringbool(),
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
    z.object({
      product: z.string().max(50),
      quantity: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(500),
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
    z.object({
      textActionType: TextActionTypeSchema,
      caseType: CaseTypeSchema.exactOptional(),
      find: z.string().exactOptional(),
      replace: z.string().exactOptional(),
      text: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

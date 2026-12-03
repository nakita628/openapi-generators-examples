import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  CaseTypeSchema,
  IdTypeSchema,
  LoremTypeSchema,
  NameTypeSchema,
  TextActionTypeSchema,
  TextDtoSchema,
  TextTypeSchema,
} from './components'

export const contract = {
  getApiCard: oc
    .route({
      method: 'GET',
      path: '/api/Card',
      tags: ['Card'],
      summary: 'Get Card',
      successDescription: 'Success',
    })
    .input(type({ 'type?': type('string') })),
  getApiCardTypes: oc.route({
    method: 'GET',
    path: '/api/Card/Types',
    tags: ['Card'],
    summary: 'Get available card types',
    successDescription: 'Success',
  }),
  getApiFinanceCountries: oc.route({
    method: 'GET',
    path: '/api/Finance/Countries',
    tags: ['Finance'],
    summary: 'Get available countries',
    successDescription: 'Success',
  }),
  getApiFinanceCryptoAddress: oc
    .route({
      method: 'GET',
      path: '/api/Finance/CryptoAddress',
      tags: ['Finance'],
      summary: 'Get crypto address',
      successDescription: 'Success',
    })
    .input(
      type({
        'cryptoType?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    ),
  getApiFinanceCryptoAddressTypes: oc.route({
    method: 'GET',
    path: '/api/Finance/CryptoAddress/Types',
    tags: ['Finance'],
    summary: 'Get available crypto types',
    successDescription: 'Success',
  }),
  getApiFinanceIbanCountryCode: oc
    .route({
      method: 'GET',
      path: '/api/Finance/Iban/{countryCode}',
      tags: ['Finance'],
      summary: 'Get IBAN by countryCode',
      successDescription: 'Success',
    })
    .input(
      type({
        countryCode: type('string').narrow(
          (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
        ),
      }),
    ),
  postApiFinanceVatValidator: oc
    .route({
      method: 'POST',
      path: '/api/Finance/Vat/Validator',
      tags: ['Finance'],
      successDescription: 'Success',
    })
    .input(type({ country: type('string'), vat: type('string') })),
  getApiMiscCultures: oc.route({
    method: 'GET',
    path: '/api/Misc/Cultures',
    tags: ['Misc'],
    successDescription: 'Success',
  }),
  getApiMiscRandomAddress: oc
    .route({
      method: 'GET',
      path: '/api/Misc/Random-Address',
      tags: ['Misc'],
      successDescription: 'Success',
    })
    .input(
      type({
        number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
        'culture?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    ),
  getApiName: oc
    .route({
      method: 'GET',
      path: '/api/Name',
      tags: ['Name'],
      summary: 'Get name',
      successDescription: 'Success',
    })
    .input(
      type({
        nameType: NameTypeSchema,
        quantity: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 5000',
          ),
      }),
    ),
  postApiNameBrandName: oc
    .route({
      method: 'POST',
      path: '/api/Name/BrandName',
      tags: ['Name'],
      summary: 'Generate brand name suggestions',
      successDescription: 'Success',
    })
    .input(
      type({
        startingWords: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    ),
  postApiNameBusinessName: oc
    .route({
      method: 'POST',
      path: '/api/Name/BusinessName',
      tags: ['Name'],
      summary: 'Get business names for a specific culture',
      successDescription: 'Success',
    })
    .input(
      type({
        number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
        'cultureCode?': type('string'),
      }),
    ),
  getApiNameCultures: oc.route({
    method: 'GET',
    path: '/api/Name/Cultures',
    tags: ['Name'],
    summary: 'Get available cultures',
    successDescription: 'Success',
  }),
  getApiNameSuggestions: oc
    .route({
      method: 'GET',
      path: '/api/Name/Suggestions',
      tags: ['Name'],
      summary: 'Get business name suggestions',
      successDescription: 'Success',
    })
    .input(
      type({
        startingWords: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    ),
  getApiPhoneCountries: oc.route({
    method: 'GET',
    path: '/api/Phone/Countries',
    tags: ['Phone'],
    summary: 'Get available countries',
    successDescription: 'Success',
  }),
  getApiPhoneGenerate: oc
    .route({
      method: 'GET',
      path: '/api/Phone/Generate',
      tags: ['Phone'],
      summary: 'Get bulk telephone numbers for a country',
      successDescription: 'Success',
    })
    .input(
      type({
        CountryCode: type('string').narrow(
          (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
        ),
        Quantity: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
      }),
    ),
  getApiPhoneIMEI: oc
    .route({
      method: 'GET',
      path: '/api/Phone/IMEI',
      tags: ['Phone'],
      summary: 'Get bulk imeis',
      successDescription: 'Success',
    })
    .input(
      type({
        Quantity: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
      }),
    ),
  getApiPhoneValidate: oc
    .route({
      method: 'GET',
      path: '/api/Phone/Validate',
      tags: ['Phone'],
      summary: 'Validate a phone number',
      successDescription: 'Success',
    })
    .input(
      type({
        telephone: type('string').narrow(
          (data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'),
        ),
        'CountryCode?': type('string').narrow(
          (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
        ),
      }),
    ),
  getApiSocialNumber: oc.route({
    method: 'GET',
    path: '/api/SocialNumber',
    tags: ['SocialNumber'],
    summary: 'Generate a social security number',
    successDescription: 'Success',
  }),
  postApiSocialNumber: oc
    .route({
      method: 'POST',
      path: '/api/SocialNumber',
      tags: ['SocialNumber'],
      summary: 'Validate VAT/identity numbers',
      successDescription: 'Success',
    })
    .input(
      type({
        idType: IdTypeSchema,
        country: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters')),
        number: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    ),
  postApiTextHumanize: oc
    .route({
      method: 'POST',
      path: '/api/Text/Humanize',
      tags: ['Text'],
      summary: 'Humanize text',
      successDescription: 'Success',
    })
    .input(TextDtoSchema),
  getApiTextLoremIpsum: oc
    .route({
      method: 'GET',
      path: '/api/Text/LoremIpsum',
      tags: ['Text'],
      summary: 'Generate lorem ipsum',
      successDescription: 'Success',
    })
    .input(
      type({
        loremType: LoremTypeSchema,
        type: TextTypeSchema,
        number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
          ),
      }),
    ),
  getApiTextPassword: oc
    .route({
      method: 'GET',
      path: '/api/Text/Password',
      tags: ['Text'],
      summary: 'Generate password',
      successDescription: 'Success',
    })
    .input(
      type({
        length: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 3 & number.integer <= 250',
          ),
        hasDigits: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        hasUppercase: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        hasSpecial: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  postApiTextReview: oc
    .route({
      method: 'POST',
      path: '/api/Text/Review',
      tags: ['Text'],
      summary: 'Get reviews (max quantity=500)',
      successDescription: 'Success',
    })
    .input(
      type({
        product: type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        quantity: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
          ),
      }),
    ),
  postApiTextTransform: oc
    .route({
      method: 'POST',
      path: '/api/Text/Transform',
      tags: ['Text'],
      summary: 'Transform text',
      successDescription: 'Success',
    })
    .input(
      type({
        textActionType: TextActionTypeSchema,
        'caseType?': CaseTypeSchema,
        'find?': type('string'),
        'replace?': type('string'),
        'text?': type('string | null'),
      }),
    ),
}

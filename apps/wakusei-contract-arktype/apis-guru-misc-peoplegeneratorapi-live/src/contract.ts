import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getApiAddress: oc.route({
    method: 'GET',
    path: '/api/address',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiAddress: oc.route({
    method: 'GET',
    path: '/api/address/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiLifestory: oc.route({
    method: 'GET',
    path: '/api/lifestory',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiLifestory: oc.route({
    method: 'GET',
    path: '/api/lifestory/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPerson: oc.route({
    method: 'GET',
    path: '/api/person',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPerson: oc.route({
    method: 'GET',
    path: '/api/person/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonAge: oc.route({
    method: 'GET',
    path: '/api/person/age',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonAge: oc.route({
    method: 'GET',
    path: '/api/person/age/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonBloodtype: oc.route({
    method: 'GET',
    path: '/api/person/bloodtype',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonBloodtype: oc.route({
    method: 'GET',
    path: '/api/person/bloodtype/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonCreditcardnumber: oc.route({
    method: 'GET',
    path: '/api/person/creditcardnumber',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonCreditcardnumber: oc.route({
    method: 'GET',
    path: '/api/person/creditcardnumber/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonCreditscore: oc.route({
    method: 'GET',
    path: '/api/person/creditscore',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonCreditscore: oc.route({
    method: 'GET',
    path: '/api/person/creditscore/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonEmail: oc.route({
    method: 'GET',
    path: '/api/person/email',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonEmail: oc.route({
    method: 'GET',
    path: '/api/person/email/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonEyecolor: oc.route({
    method: 'GET',
    path: '/api/person/eyecolor',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonEyecolor: oc.route({
    method: 'GET',
    path: '/api/person/eyecolor/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonGender: oc.route({
    method: 'GET',
    path: '/api/person/gender',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonGender: oc.route({
    method: 'GET',
    path: '/api/person/gender/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonGpa: oc.route({
    method: 'GET',
    path: '/api/person/gpa',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonGpa: oc.route({
    method: 'GET',
    path: '/api/person/gpa/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonHaschildren: oc.route({
    method: 'GET',
    path: '/api/person/haschildren',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonHaschildren: oc.route({
    method: 'GET',
    path: '/api/person/haschildren/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonHasdegree: oc.route({
    method: 'GET',
    path: '/api/person/hasdegree',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonHasdegree: oc.route({
    method: 'GET',
    path: '/api/person/hasdegree/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonHeight: oc.route({
    method: 'GET',
    path: '/api/person/height',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonHeight: oc.route({
    method: 'GET',
    path: '/api/person/height/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonIncome: oc.route({
    method: 'GET',
    path: '/api/person/income',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonIncome: oc.route({
    method: 'GET',
    path: '/api/person/income/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonJob: oc.route({
    method: 'GET',
    path: '/api/person/job',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonJob: oc.route({
    method: 'GET',
    path: '/api/person/job/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonMaritalstatus: oc.route({
    method: 'GET',
    path: '/api/person/maritalstatus',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonMaritalstatus: oc.route({
    method: 'GET',
    path: '/api/person/maritalstatus/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonName: oc.route({
    method: 'GET',
    path: '/api/person/name',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonName: oc.route({
    method: 'GET',
    path: '/api/person/name/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonPoliticalleaning: oc.route({
    method: 'GET',
    path: '/api/person/politicalleaning',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonPoliticalleaning: oc.route({
    method: 'GET',
    path: '/api/person/politicalleaning/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonReligion: oc.route({
    method: 'GET',
    path: '/api/person/religion',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonReligion: oc.route({
    method: 'GET',
    path: '/api/person/religion/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonUsername: oc.route({
    method: 'GET',
    path: '/api/person/username',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonUsername: oc.route({
    method: 'GET',
    path: '/api/person/username/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonWeight: oc.route({
    method: 'GET',
    path: '/api/person/weight',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonWeight: oc.route({
    method: 'GET',
    path: '/api/person/weight/',
    tags: ['peoplegeneratorapi-application'],
  }),
  getApiPersonNumber: oc
    .route({
      method: 'GET',
      path: '/api/person/{number}',
      tags: ['peoplegeneratorapi-application'],
    })
    .input(
      type({
        number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type('string[]')),
  getApiPersonNumber: oc
    .route({
      method: 'GET',
      path: '/api/person/{number}/',
      tags: ['peoplegeneratorapi-application'],
    })
    .input(
      type({
        number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type('string[]')),
}

import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.array(v.string())),
  getApiPersonNumber: oc
    .route({
      method: 'GET',
      path: '/api/person/{number}/',
      tags: ['peoplegeneratorapi-application'],
    })
    .input(
      v.object({
        number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.array(v.string())),
}

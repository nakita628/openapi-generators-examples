import { os } from '@orpc/server'
import { type } from 'arktype'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['Capabilities'],
    summary: 'landing page of this API',
    description:
      'The landing page provides links to the API definition, the Conformance statements and the metadata about the feature data in this dataset.',
    successDescription: 'links to the API capabilities',
  })
  .input(type({ 'f?': type('string') }))
  .output(
    type({
      'title?': 'string',
      'description?': 'string',
      links: type(
        type({
          href: 'string',
          rel: 'string',
          'type?': 'string',
          'hreflang?': 'string',
          'title?': 'string',
          'length?': 'number.integer',
          'templated?': type('boolean').describe(
            'defines if the link href value is a template with values requiring replacement',
          ),
        }),
      ).array(),
      'keywords?': 'string[]',
      'provider?': type({
        'name?': type('string').describe('Name of organization providing the service'),
        'url?': type('string').describe('Link to service providers website'),
      }),
      'contact?': type({
        'email?': type('string').describe('Email address of service provider'),
        'phone?': type('string').describe('Phone number of service provider'),
        'fax?': type('string').describe('Fax number of service provider'),
        'hours?': 'string',
        'instructions?': 'string',
        'address?': 'string',
        'postalCode?': 'string',
        'city?': 'string',
        'stateorprovince?': 'string',
        'country?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

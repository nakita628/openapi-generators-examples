import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApplicationTemplates = os
  .route({
    method: 'GET',
    path: '/applicationTemplates',
    tags: ['applicationTemplates.applicationTemplate'],
    summary: 'List applicationTemplates',
    description:
      'Retrieve a list of applicationTemplate objects from the Azure AD application gallery.',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'id',
              'id desc',
              'categories',
              'categories desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'homePageUrl',
              'homePageUrl desc',
              'logoUrl',
              'logoUrl desc',
              'publisher',
              'publisher desc',
              'supportedProvisioningTypes',
              'supportedProvisioningTypes desc',
              'supportedSingleSignOnModes',
              'supportedSingleSignOnModes desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'categories' | 'description' | 'displayName' | 'homePageUrl' | 'logoUrl' | 'publisher' | 'supportedProvisioningTypes' | 'supportedSingleSignOnModes'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationTemplatesCount = os
  .route({
    method: 'GET',
    path: '/applicationTemplates/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationTemplatesApplicationTemplateId = os
  .route({
    method: 'GET',
    path: '/applicationTemplates/{applicationTemplate-id}',
    tags: ['applicationTemplates.applicationTemplate'],
    summary: 'Get applicationTemplate',
    description: 'Retrieve the properties of an applicationTemplate object.',
  })
  .input(
    type({
      'applicationTemplate-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'categories' | 'description' | 'displayName' | 'homePageUrl' | 'logoUrl' | 'publisher' | 'supportedProvisioningTypes' | 'supportedSingleSignOnModes'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationTemplatesApplicationTemplateIdMicrosoftGraphInstantiate = os
  .route({
    method: 'POST',
    path: '/applicationTemplates/{applicationTemplate-id}/microsoft.graph.instantiate',
    tags: ['applicationTemplates.Actions'],
    summary: 'Invoke action instantiate',
    description:
      'Add an instance of an application from the Azure AD application gallery into your directory. You can also use this API to instantiate non-gallery apps. Use the following ID for the **applicationTemplate** object: `8adf8e6e-67b2-4cf2-a259-e3dc5476c621`.',
    successStatus: 201,
  })
  .input(type({ 'applicationTemplate-id': type('string'), 'displayName?': type('string | null') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

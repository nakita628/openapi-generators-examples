import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'categories',
              'description',
              'displayName',
              'homePageUrl',
              'logoUrl',
              'publisher',
              'supportedProvisioningTypes',
              'supportedSingleSignOnModes',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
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
    v.object({
      'applicationTemplate-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'categories',
              'description',
              'displayName',
              'homePageUrl',
              'logoUrl',
              'publisher',
              'supportedProvisioningTypes',
              'supportedSingleSignOnModes',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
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
  .input(
    v.object({
      'applicationTemplate-id': v.string(),
      displayName: v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

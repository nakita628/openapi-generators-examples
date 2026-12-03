import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationTemplatesCount = os
  .route({
    method: 'GET',
    path: '/applicationTemplates/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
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
    z.object({
      'applicationTemplate-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
    z.object({
      'applicationTemplate-id': z.string(),
      displayName: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

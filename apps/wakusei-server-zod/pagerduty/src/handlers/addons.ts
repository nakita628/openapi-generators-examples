import { os } from '@orpc/server'
import * as z from 'zod'
import { AddonReferenceSchema, AddonSchema, PaginationSchema } from '../components'

export const getAddons = os
  .route({
    method: 'GET',
    path: '/addons',
    tags: ['Add-ons'],
    summary: 'List installed Add-ons',
    description:
      "List all of the Add-ons installed on your account.\n\nAddon's are pieces of functionality that developers can write to insert new functionality into PagerDuty's UI.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#add-ons)\n\nScoped OAuth requires: `addons.read`\n",
    successDescription: 'A paginated array of installed Add-ons.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
      'include[]': z.literal('services').exactOptional(),
      'service_ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
      filter: z.enum(['full_page_addon', 'incident_show_addon']).exactOptional(),
    }),
  )
  .output(z.intersection(PaginationSchema, z.object({ addons: z.array(AddonReferenceSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAddons = os
  .route({
    method: 'POST',
    path: '/addons',
    tags: ['Add-ons'],
    summary: 'Install an Add-on',
    description:
      "Install an Add-on for your account.\n\nAddon's are pieces of functionality that developers can write to insert new functionality into PagerDuty's UI.\n\nGiven a configuration containing a `src` parameter, that URL will be embedded in an `iframe` on a page that's available to users from a drop-down menu.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#add-ons)\n\nScoped OAuth requires: `addons.write`\n",
    successStatus: 201,
    successDescription: 'The Add-on that was installed.',
  })
  .input(z.object({ addon: AddonSchema }))
  .output(z.object({ addon: AddonReferenceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAddonsId = os
  .route({
    method: 'GET',
    path: '/addons/{id}',
    tags: ['Add-ons'],
    summary: 'Get an Add-on',
    description:
      "Get details about an existing Add-on.\n\nAddon's are pieces of functionality that developers can write to insert new functionality into PagerDuty's UI.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#add-ons)\n\nScoped OAuth requires: `addons.read`\n",
    successDescription: 'The requested Add-on.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ addon: AddonSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAddonsId = os
  .route({
    method: 'PUT',
    path: '/addons/{id}',
    tags: ['Add-ons'],
    summary: 'Update an Add-on',
    description:
      "Update an existing Add-on.\n\nAddon's are pieces of functionality that developers can write to insert new functionality into PagerDuty's UI.\n\nGiven a configuration containing a `src` parameter, that URL will be embedded in an `iframe` on a page that's available to users from a drop-down menu.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#add-ons)\n\nScoped OAuth requires: `addons.write`\n",
    successDescription: 'The Add-on that was updated.',
  })
  .input(z.object({ id: z.string(), addon: AddonSchema }))
  .output(z.object({ addon: AddonSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAddonsId = os
  .route({
    method: 'DELETE',
    path: '/addons/{id}',
    tags: ['Add-ons'],
    summary: 'Delete an Add-on',
    description:
      "Remove an existing Add-on.\n\nAddon's are pieces of functionality that developers can write to insert new functionality into PagerDuty's UI.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#add-ons)\n\nScoped OAuth requires: `addons.write`\n",
    successStatus: 204,
    successDescription: 'The Add-on was deleted successfully.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

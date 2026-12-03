import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      'include[]': v.optional(v.literal('services')),
      'service_ids[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      filter: v.optional(v.picklist(['full_page_addon', 'incident_show_addon'])),
    }),
  )
  .output(v.intersect([PaginationSchema, v.object({ addons: v.array(AddonReferenceSchema) })]))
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
  .input(v.object({ addon: AddonSchema }))
  .output(v.object({ addon: AddonReferenceSchema }))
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
  .input(v.object({ id: v.string() }))
  .output(v.object({ addon: AddonSchema }))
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
  .input(v.object({ id: v.string(), addon: AddonSchema }))
  .output(v.object({ addon: AddonSchema }))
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include[]?': type("'services'"),
      'service_ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'filter?': type("'full_page_addon' | 'incident_show_addon'"),
    }),
  )
  .output(type(PaginationSchema).and(type({ addons: type(AddonReferenceSchema).array() })))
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
  .input(type({ addon: AddonSchema }))
  .output(type({ addon: AddonReferenceSchema }))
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
  .input(type({ id: type('string') }))
  .output(type({ addon: AddonSchema }))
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
  .input(type({ id: type('string'), addon: AddonSchema }))
  .output(type({ addon: AddonSchema }))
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

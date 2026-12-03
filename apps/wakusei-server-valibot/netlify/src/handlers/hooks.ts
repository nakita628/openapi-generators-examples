import { os } from '@orpc/server'
import * as v from 'valibot'
import { HookSchema, HookTypeSchema } from '../components'

export const getHooks = os
  .route({
    method: 'GET',
    path: '/hooks',
    tags: ['hook'],
    summary: "List a site's outgoing hooks",
    description:
      'Returns the outgoing hooks for a site. Pass `form_id` or `event` to filter the results.',
  })
  .input(
    v.object({
      site_id: v.string(),
      form_id: v.optional(v.string()),
      event: v.optional(v.string()),
    }),
  )
  .output(v.array(HookSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHooks = os
  .route({
    method: 'POST',
    path: '/hooks',
    tags: ['hook'],
    summary: 'Create an outgoing hook',
    successStatus: 201,
  })
  .input(
    v.object({
      site_id: v.string(),
      id: v.optional(v.string()),
      type: v.optional(v.string()),
      event: v.optional(v.string()),
      data: v.optional(v.object({})),
      created_at: v.optional(v.string()),
      updated_at: v.optional(v.string()),
      disabled: v.optional(v.boolean()),
    }),
  )
  .output(HookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHooksHookId = os
  .route({
    method: 'GET',
    path: '/hooks/{hook_id}',
    tags: ['hook'],
    summary: 'Get an outgoing hook',
  })
  .input(v.object({ hook_id: v.string() }))
  .output(HookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putHooksHookId = os
  .route({
    method: 'PUT',
    path: '/hooks/{hook_id}',
    tags: ['hook'],
    summary: 'Update an outgoing hook',
  })
  .input(
    v.object({
      hook_id: v.string(),
      id: v.optional(v.string()),
      site_id: v.optional(v.string()),
      type: v.optional(v.string()),
      event: v.optional(v.string()),
      data: v.optional(v.object({})),
      created_at: v.optional(v.string()),
      updated_at: v.optional(v.string()),
      disabled: v.optional(v.boolean()),
    }),
  )
  .output(HookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteHooksHookId = os
  .route({
    method: 'DELETE',
    path: '/hooks/{hook_id}',
    tags: ['hook'],
    summary: 'Delete an outgoing hook',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ hook_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHooksHookIdEnable = os
  .route({
    method: 'POST',
    path: '/hooks/{hook_id}/enable',
    tags: ['hook'],
    summary: 'Re-enable an outgoing hook',
    description: 'Re-enables an outgoing hook that was disabled after repeated delivery errors.',
  })
  .input(v.object({ hook_id: v.string() }))
  .output(HookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHooksTypes = os
  .route({
    method: 'GET',
    path: '/hooks/types',
    tags: ['hookType'],
    summary: 'List outgoing hook types',
    description:
      'Returns the available outgoing hook types. When `site_id` is given, returns only the types available to that site.',
  })
  .input(v.object({ site_id: v.optional(v.string()) }))
  .output(v.array(HookTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

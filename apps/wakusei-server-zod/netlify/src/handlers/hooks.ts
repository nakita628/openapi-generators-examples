import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      site_id: z.string(),
      form_id: z.string().exactOptional(),
      event: z.string().exactOptional(),
    }),
  )
  .output(z.array(HookSchema))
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
    z.object({
      site_id: z.string(),
      id: z.string().exactOptional(),
      type: z.string().exactOptional(),
      event: z.string().exactOptional(),
      data: z.object({}).exactOptional(),
      created_at: z.string().exactOptional(),
      updated_at: z.string().exactOptional(),
      disabled: z.boolean().exactOptional(),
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
  .input(z.object({ hook_id: z.string() }))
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
    z.object({
      hook_id: z.string(),
      id: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      type: z.string().exactOptional(),
      event: z.string().exactOptional(),
      data: z.object({}).exactOptional(),
      created_at: z.string().exactOptional(),
      updated_at: z.string().exactOptional(),
      disabled: z.boolean().exactOptional(),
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
  .input(z.object({ hook_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHooksHookIdEnable = os
  .route({
    method: 'POST',
    path: '/hooks/{hook_id}/enable',
    tags: ['hook'],
    summary: 'Re-enable an outgoing hook',
    description: 'Re-enables an outgoing hook that was disabled after repeated delivery errors.',
  })
  .input(z.object({ hook_id: z.string() }))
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
  .input(z.object({ site_id: z.string().exactOptional() }))
  .output(z.array(HookTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ site_id: type('string'), 'form_id?': type('string'), 'event?': type('string') }))
  .output(type(HookSchema).array())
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
    type({
      site_id: type('string'),
      'id?': type('string'),
      'type?': type('string'),
      'event?': type('string'),
      'data?': type({}),
      'created_at?': type('string'),
      'updated_at?': type('string'),
      'disabled?': type('boolean'),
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
  .input(type({ hook_id: type('string') }))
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
    type({
      hook_id: type('string'),
      'id?': type('string'),
      'site_id?': type('string'),
      'type?': type('string'),
      'event?': type('string'),
      'data?': type({}),
      'created_at?': type('string'),
      'updated_at?': type('string'),
      'disabled?': type('boolean'),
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
  .input(type({ hook_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHooksHookIdEnable = os
  .route({
    method: 'POST',
    path: '/hooks/{hook_id}/enable',
    tags: ['hook'],
    summary: 'Re-enable an outgoing hook',
    description: 'Re-enables an outgoing hook that was disabled after repeated delivery errors.',
  })
  .input(type({ hook_id: type('string') }))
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
  .input(type({ 'site_id?': type('string') }))
  .output(type(HookTypeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

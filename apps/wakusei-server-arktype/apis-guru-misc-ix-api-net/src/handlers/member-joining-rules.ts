import { os } from '@orpc/server'
import { type } from 'arktype'
import { MemberJoiningRuleRequestSchema, MemberJoiningRuleSchema } from '../components'

export const getMemberJoiningRules = os
  .route({
    method: 'GET',
    path: '/member-joining-rules',
    tags: ['member-joining-rules'],
    description: 'Get a list of joining rules',
    successDescription: 'List of: Polymorphic Member Joining Rule',
  })
  .input(
    type({
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'network_service?': type('string'),
    }),
  )
  .output(type(MemberJoiningRuleSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMemberJoiningRules = os
  .route({
    method: 'POST',
    path: '/member-joining-rules',
    tags: ['member-joining-rules'],
    description: 'Create a member joining rule',
    successStatus: 201,
    successDescription: 'Polymorphic Member Joining Rule',
  })
  .input(MemberJoiningRuleRequestSchema)
  .output(MemberJoiningRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMemberJoiningRulesId = os
  .route({
    method: 'GET',
    path: '/member-joining-rules/{id}',
    tags: ['member-joining-rules'],
    description: 'Get a single rule',
    successDescription: 'Polymorphic Member Joining Rule',
  })
  .input(type({ id: type('string').describe('') }))
  .output(MemberJoiningRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMemberJoiningRulesId = os
  .route({
    method: 'PUT',
    path: '/member-joining-rules/{id}',
    tags: ['member-joining-rules'],
    description: 'Update a joining rule',
    successDescription: 'Polymorphic Member Joining Rule',
  })
  .input(type({ id: type('string').describe('') }))
  .output(MemberJoiningRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMemberJoiningRulesId = os
  .route({
    method: 'DELETE',
    path: '/member-joining-rules/{id}',
    tags: ['member-joining-rules'],
    description: 'Delete a joining rule',
    successDescription: 'Polymorphic Member Joining Rule',
  })
  .input(type({ id: type('string').describe('') }))
  .output(MemberJoiningRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMemberJoiningRulesId = os
  .route({
    method: 'PATCH',
    path: '/member-joining-rules/{id}',
    tags: ['member-joining-rules'],
    description: 'Partially update a joining rule',
    successDescription: 'Polymorphic Member Joining Rule',
  })
  .input(type({ id: type('string').describe('') }))
  .output(MemberJoiningRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

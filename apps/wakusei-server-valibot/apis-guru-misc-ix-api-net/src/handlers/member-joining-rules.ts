import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: ['id1,id2,id3'] }),
        ),
      ),
      network_service: v.optional(v.string()),
    }),
  )
  .output(v.array(MemberJoiningRuleSchema))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(MemberJoiningRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

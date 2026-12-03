import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ examples: ['id1,id2,id3'] }),
        )
        .exactOptional(),
      network_service: z.string().exactOptional(),
    }),
  )
  .output(z.array(MemberJoiningRuleSchema))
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
  .input(z.object({ id: z.string().meta({ description: '' }) }))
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
  .input(z.object({ id: z.string().meta({ description: '' }) }))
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
  .input(z.object({ id: z.string().meta({ description: '' }) }))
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
  .input(z.object({ id: z.string().meta({ description: '' }) }))
  .output(MemberJoiningRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

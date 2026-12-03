import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AssistantOverridesSchema,
  CreateSquadDTOSchema,
  SquadMemberDTOSchema,
  SquadSchema,
} from '../components'

export const getSquad = os
  .route({ method: 'GET', path: '/squad', tags: ['Squads'], summary: 'List Squads' })
  .input(
    z.object({
      idAny: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(1000),
        )
        .exactOptional(),
      createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(z.array(SquadSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSquad = os
  .route({
    method: 'POST',
    path: '/squad',
    tags: ['Squads'],
    summary: 'Create Squad',
    successStatus: 201,
  })
  .input(CreateSquadDTOSchema)
  .output(SquadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSquadId = os
  .route({ method: 'GET', path: '/squad/{id}', tags: ['Squads'], summary: 'Get Squad' })
  .input(z.object({ id: z.uuid() }))
  .output(SquadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSquadId = os
  .route({ method: 'DELETE', path: '/squad/{id}', tags: ['Squads'], summary: 'Delete Squad' })
  .input(z.object({ id: z.uuid() }))
  .output(SquadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSquadId = os
  .route({ method: 'PATCH', path: '/squad/{id}', tags: ['Squads'], summary: 'Update Squad' })
  .input(
    z.object({
      id: z.uuid(),
      name: z.string().meta({ description: 'This is the name of the squad.' }).exactOptional(),
      members: z
        .array(SquadMemberDTOSchema)
        .meta({
          description:
            'This is the list of assistants that make up the squad.\n\nThe call will start with the first assistant in the list.',
        }),
      membersOverrides: AssistantOverridesSchema.meta({
        description:
          "This can be used to override all the assistants' settings and provide values for their template variables.\n\nBoth `membersOverrides` and `members[n].assistantOverrides` can be used together. First, `members[n].assistantOverrides` is applied. Then, `membersOverrides` is applied as a global override.",
      }).exactOptional(),
    }),
  )
  .output(SquadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

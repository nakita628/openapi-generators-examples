import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AudienceListSchema,
  AudienceSchema,
  CreateAudienceRequestSchema,
  PredicateSchema,
} from '../components'

const t = initTRPC.create()

export const audiencesRouter = t.router({
  getAudiences: t.procedure
    .input(z.object({ page: z.int().exactOptional(), per_page: z.int().max(50).exactOptional() }))
    .output(AudienceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAudiences: t.procedure
    .input(CreateAudienceRequestSchema)
    .output(AudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAudiencesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AudienceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAudiencesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z
          .string()
          .meta({ description: 'The name of the audience.', examples: ['Enterprise Accounts'] })
          .exactOptional(),
        predicates: z
          .array(PredicateSchema)
          .meta({
            description: 'The predicates that define which contacts belong to the audience.',
            examples: [
              [
                {
                  attribute: 'custom_attributes.plan',
                  type: 'string',
                  comparison: 'eq',
                  value: 'enterprise',
                },
              ],
            ],
          })
          .exactOptional(),
        role_predicates: z
          .array(PredicateSchema)
          .meta({
            description:
              'Role-based predicates that further filter audience membership by contact role.',
            examples: [
              [
                {
                  attribute: 'role',
                  type: 'role',
                  comparison: 'in',
                  value: ['user_role', 'contact_role', 'visitor_role'],
                },
              ],
            ],
          })
          .exactOptional(),
      }),
    )
    .output(AudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAudiencesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

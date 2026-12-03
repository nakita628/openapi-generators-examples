import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AudienceListSchema,
  AudienceSchema,
  CreateAudienceRequestSchema,
  PredicateSchema,
} from '../components'

const t = initTRPC.create()

export const audiencesRouter = t.router({
  getAudiences: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer(), v.maxValue(50)),
        }),
      ),
    )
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
    .input(v.object({ id: v.string() }))
    .output(AudienceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAudiencesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the audience.'),
            v.metadata({ examples: ['Enterprise Accounts'] }),
          ),
        ),
        predicates: v.optional(
          v.pipe(
            v.array(PredicateSchema),
            v.description('The predicates that define which contacts belong to the audience.'),
            v.metadata({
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
            }),
          ),
        ),
        role_predicates: v.optional(
          v.pipe(
            v.array(PredicateSchema),
            v.description(
              'Role-based predicates that further filter audience membership by contact role.',
            ),
            v.metadata({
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
            }),
          ),
        ),
      }),
    )
    .output(AudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAudiencesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

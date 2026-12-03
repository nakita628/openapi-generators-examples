import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateOrganizationTailnetResponseSchema,
  ListOrganizationTailnetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizationsOrganizationTailnets: t.procedure
    .input(
      v.object({
        organization: v.pipe(v.string(), v.metadata({ examples: ['-'] })),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        cursor: v.optional(v.string()),
      }),
    )
    .output(ListOrganizationTailnetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationTailnets: t.procedure
    .input(
      v.object({
        organization: v.pipe(v.string(), v.metadata({ examples: ['-'] })),
        displayName: v.pipe(
          v.string(),
          v.description(
            'A custom name for the tailnet. It can contain letters, numbers, spaces, apostrophes, and hyphens, and must\nbe unique within the organization.\n',
          ),
          v.metadata({ examples: ['Production staging'] }),
        ),
      }),
    )
    .output(CreateOrganizationTailnetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

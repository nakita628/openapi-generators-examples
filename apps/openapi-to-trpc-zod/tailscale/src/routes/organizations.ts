import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateOrganizationTailnetResponseSchema,
  ListOrganizationTailnetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizationsOrganizationTailnets: t.procedure
    .input(
      z.object({
        organization: z.string().meta({ examples: ['-'] }),
        limit: z.int().min(1).max(100).default(100).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(ListOrganizationTailnetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationTailnets: t.procedure
    .input(
      z.object({
        organization: z.string().meta({ examples: ['-'] }),
        displayName: z
          .string()
          .meta({
            description:
              'A custom name for the tailnet. It can contain letters, numbers, spaces, apostrophes, and hyphens, and must\nbe unique within the organization.\n',
            examples: ['Production staging'],
          }),
      }),
    )
    .output(CreateOrganizationTailnetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

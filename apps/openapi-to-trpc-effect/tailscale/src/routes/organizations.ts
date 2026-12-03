import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CreateOrganizationTailnetResponseSchema,
  ListOrganizationTailnetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizationsOrganizationTailnets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization: Schema.String.annotate({ jsonSchemaExamples: ['-'] }),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOrganizationTailnetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationTailnets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization: Schema.String.annotate({ jsonSchemaExamples: ['-'] }),
          displayName: Schema.String.annotate({
            description:
              'A custom name for the tailnet. It can contain letters, numbers, spaces, apostrophes, and hyphens, and must\nbe unique within the organization.\n',
            jsonSchemaExamples: ['Production staging'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateOrganizationTailnetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

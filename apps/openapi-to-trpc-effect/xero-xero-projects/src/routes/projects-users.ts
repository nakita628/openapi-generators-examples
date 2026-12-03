import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ProjectUsersSchema } from '../components'

const t = initTRPC.create()

export const ProjectsUsersRouter = t.router({
  getProjectsUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ jsonSchemaExamples: [100] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectUsersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

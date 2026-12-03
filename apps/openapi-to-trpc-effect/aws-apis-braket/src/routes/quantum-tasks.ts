import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SearchQuantumTasksFilterSchema, SearchQuantumTasksResponseSchema } from '../components'

const t = initTRPC.create()

export const quantumTasksRouter = t.router({
  postQuantumTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          filters: Schema.Array(SearchQuantumTasksFilterSchema)
            .check(Schema.isMinLength(0), Schema.isMaxLength(10))
            .annotate({ description: 'Array of <code>SearchQuantumTasksFilter</code> objects.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchQuantumTasksResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

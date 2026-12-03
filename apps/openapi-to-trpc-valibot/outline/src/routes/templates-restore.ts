import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PolicySchema, TemplateSchema } from '../components'

const t = initTRPC.create()

export const templatesRestoreRouter = t.router({
  postTemplatesRestore: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TemplateSchema, policies: v.array(PolicySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

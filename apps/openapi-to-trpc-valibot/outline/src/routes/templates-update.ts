import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PolicySchema, TemplateSchema } from '../components'

const t = initTRPC.create()

export const templatesUpdateRouter = t.router({
  postTemplatesUpdate: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('The title of the template.'))),
        data: v.optional(
          v.pipe(
            v.object({}),
            v.description('The body of the template as a Prosemirror document.'),
          ),
        ),
        icon: v.optional(
          v.pipe(v.nullable(v.string()), v.description('An emoji to use as the template icon.')),
        ),
        color: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/))),
            v.description('The color of the template icon in hex format.'),
          ),
        ),
        fullWidth: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the template should be displayed full width.'),
          ),
        ),
        collectionId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Identifier for the collection to which the template belongs. Set to null for a workspace-wide template.',
            ),
          ),
        ),
        publish: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to true to publish a draft template so it becomes available to other members.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TemplateSchema, policies: v.array(PolicySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

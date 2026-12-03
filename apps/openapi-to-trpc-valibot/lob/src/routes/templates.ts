import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DateFilterSchema,
  EngineSchema,
  ListSchema,
  MetadataSchema,
  ResourceDescriptionSchema,
  TemplateDeletionSchema,
  TemplateHtmlSchema,
  TemplateRequiredVarsSchema,
  TemplateSchema,
  TemplateVersionDeletionSchema,
  TemplateVersionSchema,
  TemplateWritableSchema,
  TmplIdSchema,
  VrsnIdSchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplatesTmplIdVersionsVrsnId: t.procedure
    .input(v.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTmplIdVersionsVrsnId: t.procedure
    .input(
      v.object({
        tmpl_id: TmplIdSchema,
        vrsn_id: VrsnIdSchema,
        description: v.optional(ResourceDescriptionSchema),
        engine: v.optional(EngineSchema),
        required_vars: v.optional(TemplateRequiredVarsSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTmplIdVersionsVrsnId: t.procedure
    .input(v.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema }))
    .output(TemplateVersionDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTmplIdVersions: t.procedure
    .input(
      v.object({
        tmpl_id: TmplIdSchema,
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(v.array(v.string())),
        date_created: v.optional(DateFilterSchema),
      }),
    )
    .output(
      v.intersect([
        ListSchema,
        v.partial(
          v.object({
            data: v.pipe(
              v.array(TemplateVersionSchema),
              v.description('list of template versions'),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTmplIdVersions: t.procedure
    .input(
      v.object({
        tmpl_id: TmplIdSchema,
        description: v.optional(ResourceDescriptionSchema),
        html: TemplateHtmlSchema,
        engine: v.optional(EngineSchema),
        required_vars: v.optional(TemplateRequiredVarsSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTmplId: t.procedure.input(v.object({ tmpl_id: TmplIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTemplatesTmplId: t.procedure
    .input(
      v.object({
        tmpl_id: TmplIdSchema,
        description: v.optional(ResourceDescriptionSchema),
        published_version: v.optional(
          v.intersect([
            v.pipe(
              v.string(),
              v.description(
                "The ID of the published version of a template you'd like to update. The published version is the one that will be used in any Print & Mail API requests that reference the specified template. Will err if the referenced `published_version` has been deleted or does not exist.",
              ),
            ),
            VrsnIdSchema,
          ]),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTmplId: t.procedure
    .input(v.object({ tmpl_id: TmplIdSchema }))
    .output(TemplateDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplates: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.metadata({ examples: [10] }),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(v.array(v.string())),
        date_created: v.optional(DateFilterSchema),
        metadata: v.optional(MetadataSchema),
      }),
    )
    .output(
      v.intersect([
        ListSchema,
        v.partial(
          v.object({ data: v.pipe(v.array(TemplateSchema), v.description('list of templates')) }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure.input(TemplateWritableSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

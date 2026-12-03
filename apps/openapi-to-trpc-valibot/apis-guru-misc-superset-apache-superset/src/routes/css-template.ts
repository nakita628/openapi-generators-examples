import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CssTemplateRestApiGetListSchema,
  CssTemplateRestApiGetSchema,
  CssTemplateRestApiPostSchema,
  CssTemplateRestApiPutSchema,
  RelatedResponseSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const cssTemplateRouter = t.router({
  getCssTemplate: t.procedure
    .output(
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.description('The total record count on the backend')),
          description_columns: v.partial(
            v.object({
              column_name: v.pipe(
                v.string(),
                v.description('The description for the column name. Will be translated by babel'),
                v.metadata({ examples: ['A Nice description for the column'] }),
              ),
            }),
          ),
          ids: v.pipe(
            v.array(v.string()),
            v.description("A list of item ids, useful when you don't know the column id"),
          ),
          label_columns: v.partial(
            v.object({
              column_name: v.pipe(
                v.string(),
                v.description('The label for the column name. Will be translated by babel'),
                v.metadata({ examples: ['A Nice label for the column'] }),
              ),
            }),
          ),
          list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          list_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['List Items'] }),
          ),
          order_columns: v.pipe(
            v.array(v.string()),
            v.description('A list of allowed columns to sort'),
          ),
          result: v.pipe(
            v.array(CssTemplateRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCssTemplate: t.procedure
    .input(CssTemplateRestApiPostSchema)
    .output(v.partial(v.object({ id: v.string(), result: CssTemplateRestApiPostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCssTemplate: t.procedure
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCssTemplateInfo: t.procedure
    .output(
      v.partial(
        v.object({
          add_columns: v.object({}),
          edit_columns: v.object({}),
          filters: v.partial(
            v.object({
              column_name: v.array(
                v.partial(
                  v.object({
                    name: v.pipe(
                      v.string(),
                      v.description('The filter name. Will be translated by babel'),
                    ),
                    operator: v.pipe(
                      v.string(),
                      v.description('The filter operation key to use on list filters'),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: v.pipe(
            v.array(v.string()),
            v.description('The user permissions for this API resource'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCssTemplateRelatedColumnName: t.procedure
    .input(v.object({ column_name: v.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCssTemplatePk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(
      v.partial(
        v.object({
          description_columns: v.partial(
            v.object({
              column_name: v.pipe(
                v.string(),
                v.description('The description for the column name. Will be translated by babel'),
                v.metadata({ examples: ['A Nice description for the column'] }),
              ),
            }),
          ),
          id: v.pipe(v.string(), v.description('The item id')),
          label_columns: v.partial(
            v.object({
              column_name: v.pipe(
                v.string(),
                v.description('The label for the column name. Will be translated by babel'),
                v.metadata({ examples: ['A Nice label for the column'] }),
              ),
            }),
          ),
          result: CssTemplateRestApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCssTemplatePk: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        css: v.optional(v.nullable(v.string())),
        template_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(250)))),
      }),
    )
    .output(v.partial(v.object({ result: CssTemplateRestApiPutSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCssTemplatePk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetSensitivityInspectionTemplateResponseSchema,
  ListOfStringSchema,
  ListSensitivityInspectionTemplatesResponseSchema,
  UpdateSensitivityInspectionTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplatesSensitivityInspectionsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GetSensitivityInspectionTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesSensitivityInspectionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A custom description of the template. The description can contain as many as 200 characters.',
            ),
          ),
        ),
        excludes: v.optional(
          v.pipe(
            v.partial(
              v.object({
                managedDataIdentifierIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of unique identifiers, one for each managed data identifier to exclude. To retrieve a list of valid values, use the ListManagedDataIdentifiers operation.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies managed data identifiers to exclude (not use) when performing automated sensitive data discovery for an Amazon Macie account. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
            ),
          ),
        ),
        includes: v.optional(
          v.pipe(
            v.partial(
              v.object({
                allowListIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of unique identifiers, one for each allow list to include.',
                    ),
                  ),
                ]),
                customDataIdentifierIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of unique identifiers, one for each custom data identifier to include.',
                    ),
                  ),
                ]),
                managedDataIdentifierIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>An array of unique identifiers, one for each managed data identifier to include.</p> <p>Amazon Macie uses these managed data identifiers in addition to managed data identifiers that are subsequently released and recommended for automated sensitive data discovery. To retrieve a list of valid values for the managed data identifiers that are currently available, use the ListManagedDataIdentifiers operation.</p> <para/>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies the allow lists, custom data identifiers, and managed data identifiers to include (use) when performing automated sensitive data discovery for an Amazon Macie account. The configuration must specify at least one custom data identifier or managed data identifier. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateSensitivityInspectionTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesSensitivityInspections: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
          nextToken: v.string(),
        }),
      ),
    )
    .output(ListSensitivityInspectionTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

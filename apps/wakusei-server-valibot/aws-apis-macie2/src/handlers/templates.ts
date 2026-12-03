import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GetSensitivityInspectionTemplateResponseSchema,
  ListOfStringSchema,
  ListSensitivityInspectionTemplatesResponseSchema,
  UpdateSensitivityInspectionTemplateResponseSchema,
} from '../components'

export const getTemplatesSensitivityInspectionsId = os
  .route({
    method: 'GET',
    path: '/templates/sensitivity-inspections/{id}',
    description:
      ' <p>Retrieves the settings for the sensitivity inspection template for an account.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(GetSensitivityInspectionTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTemplatesSensitivityInspectionsId = os
  .route({
    method: 'PUT',
    path: '/templates/sensitivity-inspections/{id}',
    description:
      ' <p>Updates the settings for the sensitivity inspection template for an account.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesSensitivityInspections = os
  .route({
    method: 'GET',
    path: '/templates/sensitivity-inspections',
    description:
      ' <p>Retrieves a subset of information about the sensitivity inspection template for an account.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(25),
        ),
      ),
      nextToken: v.optional(v.string()),
    }),
  )
  .output(ListSensitivityInspectionTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

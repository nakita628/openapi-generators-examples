import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      description: z
        .string()
        .meta({
          description:
            'A custom description of the template. The description can contain as many as 200 characters.',
        })
        .exactOptional(),
      excludes: z
        .object({
          managedDataIdentifierIds: z
            .intersection(
              ListOfStringSchema,
              z
                .any()
                .meta({
                  description:
                    'An array of unique identifiers, one for each managed data identifier to exclude. To retrieve a list of valid values, use the ListManagedDataIdentifiers operation.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Specifies managed data identifiers to exclude (not use) when performing automated sensitive data discovery for an Amazon Macie account. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
        })
        .exactOptional(),
      includes: z
        .object({
          allowListIds: z
            .intersection(
              ListOfStringSchema,
              z
                .any()
                .meta({
                  description:
                    'An array of unique identifiers, one for each allow list to include.',
                }),
            )
            .exactOptional(),
          customDataIdentifierIds: z
            .intersection(
              ListOfStringSchema,
              z
                .any()
                .meta({
                  description:
                    'An array of unique identifiers, one for each custom data identifier to include.',
                }),
            )
            .exactOptional(),
          managedDataIdentifierIds: z
            .intersection(
              ListOfStringSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>An array of unique identifiers, one for each managed data identifier to include.</p> <p>Amazon Macie uses these managed data identifiers in addition to managed data identifiers that are subsequently released and recommended for automated sensitive data discovery. To retrieve a list of valid values for the managed data identifiers that are currently available, use the ListManagedDataIdentifiers operation.</p> <para/>',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Specifies the allow lists, custom data identifiers, and managed data identifiers to include (use) when performing automated sensitive data discovery for an Amazon Macie account. The configuration must specify at least one custom data identifier or managed data identifier. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
        })
        .exactOptional(),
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
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(25),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  )
  .output(ListSensitivityInspectionTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

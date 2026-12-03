import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'description?': type('string').describe(
        'A custom description of the template. The description can contain as many as 200 characters.',
      ),
      'excludes?': type({
        'managedDataIdentifierIds?': type(ListOfStringSchema).and(
          type('unknown').describe(
            'An array of unique identifiers, one for each managed data identifier to exclude. To retrieve a list of valid values, use the ListManagedDataIdentifiers operation.',
          ),
        ),
      }).describe(
        'Specifies managed data identifiers to exclude (not use) when performing automated sensitive data discovery for an Amazon Macie account. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
      ),
      'includes?': type({
        'allowListIds?': type(ListOfStringSchema).and(
          type('unknown').describe(
            'An array of unique identifiers, one for each allow list to include.',
          ),
        ),
        'customDataIdentifierIds?': type(ListOfStringSchema).and(
          type('unknown').describe(
            'An array of unique identifiers, one for each custom data identifier to include.',
          ),
        ),
        'managedDataIdentifierIds?': type(ListOfStringSchema).and(
          type('unknown').describe(
            '<p>An array of unique identifiers, one for each managed data identifier to include.</p> <p>Amazon Macie uses these managed data identifiers in addition to managed data identifiers that are subsequently released and recommended for automated sensitive data discovery. To retrieve a list of valid values for the managed data identifiers that are currently available, use the ListManagedDataIdentifiers operation.</p> <para/>',
          ),
        ),
      }).describe(
        'Specifies the allow lists, custom data identifiers, and managed data identifiers to include (use) when performing automated sensitive data discovery for an Amazon Macie account. The configuration must specify at least one custom data identifier or managed data identifier. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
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
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'nextToken?': type('string'),
    }),
  )
  .output(ListSensitivityInspectionTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

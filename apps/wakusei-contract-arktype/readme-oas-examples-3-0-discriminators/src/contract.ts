import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ApplicationApprovedEventSchema,
  ApplicationDeniedEventSchema,
  BaseVehicleSchema,
  CatNoDiscSchema,
  CatSchema,
  DogNoDiscSchema,
  DogSchema,
  GcsImportSchema,
  Object1Schema,
  Object2Schema,
  OptionOneNoDiscSchema,
  OptionThreeNoDiscSchema,
  OptionTwoNoDiscSchema,
  S3ImportSchema,
} from './components'

export const contract = {
  patchDiscriminatorWithMapping: oc
    .route({
      method: 'PATCH',
      path: '/discriminator-with-mapping',
      summary: 'oneOf with discriminator and mapping',
      description:
        'Polymorphic `oneOf` schema with a top-level discriminator and a mapping definition.',
      successDescription: 'Updated',
    })
    .input(
      type(type(OptionOneNoDiscSchema).and({ discrim: "'Option One'" })).or(
        type(OptionTwoNoDiscSchema).and({ discrim: "'Option Two'" }),
      ),
    ),
  patchDiscriminatorWithNoMapping: oc
    .route({
      method: 'PATCH',
      path: '/discriminator-with-no-mapping',
      summary: 'oneOf with top-level discriminator (no mapping)',
      description:
        'Polymorphic `oneOf` schema with a top-level discriminator and **no** mapping definition.',
      successDescription: 'Updated',
    })
    .input(
      type(type(OptionOneNoDiscSchema).and({ discrim: "'OptionOneNoDisc'" })).or(
        type(OptionTwoNoDiscSchema).and({ discrim: "'OptionTwoNoDisc'" }),
      ),
    ),
  patchEmbeddedDiscriminator: oc
    .route({
      method: 'PATCH',
      path: '/embedded-discriminator',
      summary: 'oneOf request with a nested allOf and embedded discriminator',
      description:
        'This operation contains a request schema of a `oneOf` that itself contains an `allOf` with a discriminator for the afformentioned `allOf`. This is considered an embedded discriminator.',
      successDescription: 'Updated',
    })
    .input(type(CatSchema).or(DogSchema)),
  patchOneofAllofTopLevelDisc: oc
    .route({
      method: 'PATCH',
      path: '/oneof-allof-top-level-disc',
      summary: 'oneOf request with a nested allOf and top level discriminator',
      description:
        'This operation has a `oneOf`, with a discriminator, but its `oneOf` contents contain an `allOf` where that discriminator `propertyName` is in reference to.',
      successDescription: 'Updated',
    })
    .input(
      type(type(CatNoDiscSchema).and({ pet_type: "'CatNoDisc'" })).or(
        type(DogNoDiscSchema).and({ pet_type: "'DogNoDisc'" }),
      ),
    ),
  patchNestedOneOfObjectWithNestedOneOf: oc
    .route({
      method: 'PATCH',
      path: '/nested-one-of-object-with-nested-one-of',
      summary: 'oneOf request with a nested oneOf, and embedded discriminator',
    })
    .input(
      type({
        'config?': type(type(Object1Schema).or(Object2Schema)).or(type(CatSchema).or(DogSchema)),
        '+': 'reject',
      }),
    ),
  patchMappingWithDuplicateSchemas: oc
    .route({
      method: 'PATCH',
      path: '/mapping-with-duplicate-schemas',
      summary: 'Handle a schema with duplicate mapping schemas',
      description:
        'Render a schema with a discriminator, where the mapping reuses a schema more than once.\n> **Note:** the discriminator is `discrimValue`, not `discrim`.',
      successStatus: 201,
    })
    .input(
      type(
        type(type(OptionOneNoDiscSchema).and({ discrimValue: "'oneA' | 'oneB' | 'oneC'" })).or(
          type(OptionTwoNoDiscSchema).and({ discrimValue: "'twoA' | 'twoB'" }),
        ),
      ).or(type(OptionThreeNoDiscSchema).and({ discrimValue: "'three'" })),
    ),
  patchMappingOfSchemaNames: oc
    .route({
      method: 'PATCH',
      path: '/mapping-of-schema-names',
      summary: 'Discriminator with a schema name mapping',
      description:
        'Schema names, instead of `$ref` pointers, can be used in discriminator mappings.',
      successDescription: 'Updated',
    })
    .input(
      type(type(OptionOneNoDiscSchema).and({ discrim: "'OptionOneNoDisc'" })).or(
        type(OptionTwoNoDiscSchema).and({ discrim: "'OptionTwoNoDisc'" }),
      ),
    ),
  patchImproperDiscriminatorPlacement: oc
    .route({
      method: 'PATCH',
      path: '/improper-discriminator-placement',
      tags: ['Quirks'],
      summary: 'oneOf with a discriminator that is referencing a property up a level',
      description:
        "This operation has a `discriminator` that's in reference to a property a level above it. **This is an improper use of discriminators.** Though this is improper, in this case we should ignore the discriminator instead of failing to render the operation.",
    })
    .input(
      type({
        'connector_type?': "'s3Import' | 'gcsImport'",
        'connector_properties?': type(
          type(GcsImportSchema).and({ connector_type: "'gcsImport'" }),
        ).or(type(S3ImportSchema).and({ connector_type: "'s3Import'" })),
      }),
    ),
  patchRedoclyFlavoredDiscriminator: oc
    .route({
      method: 'PATCH',
      path: '/redocly-flavored-discriminator',
      tags: ['Quirks'],
      summary: 'Discriminator without `anyOf` or `oneOf` that Redocly supports',
      description:
        'Redocly allows users to define [a discriminator mapping without an `anyOf` or `oneOf` that contains the discriminated objects](https://redocly.com/docs/resources/discriminator#allof-for-inheritance). This endpoint demonstrates that.',
    })
    .input(
      type({
        'vehicle?': BaseVehicleSchema,
        'some_other_property?': type('string').describe(
          'Some other property that should render alongside the discriminated property',
        ),
      }),
    ),
  postPotentiallyUndefinedFormData: oc
    .route({
      method: 'POST',
      path: '/potentially-undefined-formData',
      tags: ['Quirks'],
      summary: 'Handling for potentially undefined formData',
      description:
        'This operation contains a schema that at one point produced an edgecase within the form system where `formData` was `undefined`.',
    })
    .input(
      type(type(ApplicationApprovedEventSchema).and({ event_type: "'application_approved'" })).or(
        type(ApplicationDeniedEventSchema).and({ event_type: "'application_denied'" }),
      ),
    ),
}

import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.xor([
        z.intersection(OptionOneNoDiscSchema, z.object({ discrim: z.literal('Option One') })),
        z.intersection(OptionTwoNoDiscSchema, z.object({ discrim: z.literal('Option Two') })),
      ]),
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
      z.xor([
        z.intersection(OptionOneNoDiscSchema, z.object({ discrim: z.literal('OptionOneNoDisc') })),
        z.intersection(OptionTwoNoDiscSchema, z.object({ discrim: z.literal('OptionTwoNoDisc') })),
      ]),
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
    .input(z.xor([CatSchema, DogSchema])),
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
      z.xor([
        z.intersection(CatNoDiscSchema, z.object({ pet_type: z.literal('CatNoDisc') })),
        z.intersection(DogNoDiscSchema, z.object({ pet_type: z.literal('DogNoDisc') })),
      ]),
    ),
  patchNestedOneOfObjectWithNestedOneOf: oc
    .route({
      method: 'PATCH',
      path: '/nested-one-of-object-with-nested-one-of',
      summary: 'oneOf request with a nested oneOf, and embedded discriminator',
    })
    .input(
      z.strictObject({
        config: z
          .xor([Object1Schema, Object2Schema, z.xor([CatSchema, DogSchema])])
          .exactOptional(),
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
      z.xor([
        z.intersection(
          OptionOneNoDiscSchema,
          z.object({ discrimValue: z.enum(['oneA', 'oneB', 'oneC']) }),
        ),
        z.intersection(OptionTwoNoDiscSchema, z.object({ discrimValue: z.enum(['twoA', 'twoB']) })),
        z.intersection(OptionThreeNoDiscSchema, z.object({ discrimValue: z.literal('three') })),
      ]),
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
      z.xor([
        z.intersection(OptionOneNoDiscSchema, z.object({ discrim: z.literal('OptionOneNoDisc') })),
        z.intersection(OptionTwoNoDiscSchema, z.object({ discrim: z.literal('OptionTwoNoDisc') })),
      ]),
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
      z.object({
        connector_type: z.enum(['s3Import', 'gcsImport']).exactOptional(),
        connector_properties: z
          .xor([
            z.intersection(GcsImportSchema, z.object({ connector_type: z.literal('gcsImport') })),
            z.intersection(S3ImportSchema, z.object({ connector_type: z.literal('s3Import') })),
          ])
          .exactOptional(),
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
      z.object({
        vehicle: BaseVehicleSchema.exactOptional(),
        some_other_property: z
          .string()
          .default('default-value')
          .meta({
            description:
              'Some other property that should render alongside the discriminated property',
          })
          .exactOptional(),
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
      z.xor([
        z.intersection(
          ApplicationApprovedEventSchema,
          z.object({ event_type: z.literal('application_approved') }),
        ),
        z.intersection(
          ApplicationDeniedEventSchema,
          z.object({ event_type: z.literal('application_denied') }),
        ),
      ]),
    ),
}

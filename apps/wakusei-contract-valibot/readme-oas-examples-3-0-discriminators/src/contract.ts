import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.union([
        v.intersect([OptionOneNoDiscSchema, v.object({ discrim: v.literal('Option One') })]),
        v.intersect([OptionTwoNoDiscSchema, v.object({ discrim: v.literal('Option Two') })]),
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
      v.union([
        v.intersect([OptionOneNoDiscSchema, v.object({ discrim: v.literal('OptionOneNoDisc') })]),
        v.intersect([OptionTwoNoDiscSchema, v.object({ discrim: v.literal('OptionTwoNoDisc') })]),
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
    .input(v.union([CatSchema, DogSchema])),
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
      v.union([
        v.intersect([CatNoDiscSchema, v.object({ pet_type: v.literal('CatNoDisc') })]),
        v.intersect([DogNoDiscSchema, v.object({ pet_type: v.literal('DogNoDisc') })]),
      ]),
    ),
  patchNestedOneOfObjectWithNestedOneOf: oc
    .route({
      method: 'PATCH',
      path: '/nested-one-of-object-with-nested-one-of',
      summary: 'oneOf request with a nested oneOf, and embedded discriminator',
    })
    .input(
      v.partial(
        v.strictObject({
          config: v.union([Object1Schema, Object2Schema, v.union([CatSchema, DogSchema])]),
        }),
      ),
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
      v.union([
        v.intersect([
          OptionOneNoDiscSchema,
          v.object({ discrimValue: v.picklist(['oneA', 'oneB', 'oneC']) }),
        ]),
        v.intersect([
          OptionTwoNoDiscSchema,
          v.object({ discrimValue: v.picklist(['twoA', 'twoB']) }),
        ]),
        v.intersect([OptionThreeNoDiscSchema, v.object({ discrimValue: v.literal('three') })]),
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
      v.union([
        v.intersect([OptionOneNoDiscSchema, v.object({ discrim: v.literal('OptionOneNoDisc') })]),
        v.intersect([OptionTwoNoDiscSchema, v.object({ discrim: v.literal('OptionTwoNoDisc') })]),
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
      v.partial(
        v.object({
          connector_type: v.picklist(['s3Import', 'gcsImport']),
          connector_properties: v.union([
            v.intersect([GcsImportSchema, v.object({ connector_type: v.literal('gcsImport') })]),
            v.intersect([S3ImportSchema, v.object({ connector_type: v.literal('s3Import') })]),
          ]),
        }),
      ),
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
      v.object({
        vehicle: v.optional(BaseVehicleSchema),
        some_other_property: v.pipe(
          v.optional(v.string(), 'default-value'),
          v.description(
            'Some other property that should render alongside the discriminated property',
          ),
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
      v.union([
        v.intersect([
          ApplicationApprovedEventSchema,
          v.object({ event_type: v.literal('application_approved') }),
        ]),
        v.intersect([
          ApplicationDeniedEventSchema,
          v.object({ event_type: v.literal('application_denied') }),
        ]),
      ]),
    ),
}

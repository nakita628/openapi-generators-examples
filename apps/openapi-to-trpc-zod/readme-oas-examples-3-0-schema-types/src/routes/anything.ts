import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CircularSchema, StringEnumSchema } from '../components'

const t = initTRPC.create()

export const anythingRouter = t.router({
  putAnythingStrings: t.procedure
    .input(
      z.object({
        binary: z.file().exactOptional(),
        'binary (with default)': z.file().default('data:text/plain;name=file1.txt;base64,dGVzdDE='),
        blob: z
          .string()
          .meta({
            description: 'Strings with `format: blob` should render a `<textarea>`.',
            examples: ['This is some example content for this parameter.'],
          })
          .exactOptional(),
        date: z.iso.date().exactOptional(),
        'date (with pattern)': z.iso
          .date()
          .regex(/(\d{4})-(\d{2})-(\d{2})/)
          .meta({ description: 'This accepts a pattern of matching `(\\d{4})-(\\d{2})-(\\d{2})`' })
          .exactOptional(),
        'date-time': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Unsupported due to the varying ways that `date-time` is utilized in API definitions for representing dates, the [lack of wide browser support for the input](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/datetime-local#Browser_compatibility), and that it's not [RFC 3339](https://tools.ietf.org/html/rfc3339) compliant.",
          })
          .exactOptional(),
        html: z
          .string()
          .meta({ description: 'Strings with `format: html` should render a `<textarea>`.' })
          .exactOptional(),
        json: z
          .string()
          .meta({
            description:
              'This is a special ReadMe data type to render a `<textarea>` to be parsed as JSON',
          })
          .exactOptional(),
        string: z.string().exactOptional(),
        password: z.string().exactOptional(),
        'password (minLength: 5, maxLength: 20)': z
          .string()
          .min(5)
          .max(20)
          .meta({
            description:
              'This `format: password` input has a `minLength` and `maxLength` configured.',
          })
          .exactOptional(),
        url: z.url().exactOptional(),
        'unknown-format': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingStrings: t.procedure
    .input(
      z.object({
        stock: z.string().exactOptional(),
        'description (markdown)': z
          .string()
          .meta({
            description:
              'This is a string with a **markdown** description: [link](ref:action-object)',
          })
          .exactOptional(),
        title: z.string().exactOptional(),
        required: z.string().meta({ description: 'This string should be required.' }),
        default: z
          .string()
          .default('default value')
          .meta({ description: 'This string has a `default` of `default value`.' })
          .exactOptional(),
        'default (null)': z
          .string()
          .meta({ description: 'This string has a `default` of `null`.' })
          .exactOptional(),
        'default (required)': z
          .string()
          .default('default value')
          .meta({ description: 'This string has a `default` of `default value` and is required.' }),
        nullable: z
          .string()
          .nullable()
          .meta({ description: 'This string has is `nullable`.' })
          .exactOptional(),
        enum: z.enum(['available', 'pending', 'sold']).exactOptional(),
        'enum (with default)': z
          .enum(['available', 'pending', 'sold'])
          .default('available')
          .meta({ description: 'This enum has a `default` of `available`.' })
          .exactOptional(),
        'enum (with default and required)': z
          .enum(['available', 'pending', 'sold'])
          .default('available')
          .meta({ description: 'This enum has a `default` of `available` and is required.' })
          .exactOptional(),
        'enum (with empty option)': z
          .enum(['', 'available', 'pending', 'sold'])
          .meta({
            description: 'This enum has a an empty string (`""`) as one of its available options.',
          })
          .exactOptional(),
        'enum (with empty option and empty default)': z
          .literal('')
          .default('')
          .meta({
            description:
              'This enum has a an empty string (`""`) as its only available option, and that same value is set as its `default`.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingStringsTopLevelPayloads: t.procedure.input(z.string()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAnythingStringsTopLevelPayloads: t.procedure.input(z.string()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAnythingNumbers: t.procedure
    .input(
      z.object({
        'integer (format: int8)': z.int().exactOptional(),
        'integer (format: uint8)': z.int().exactOptional(),
        'integer (format: int16)': z.int().exactOptional(),
        'integer (format: uint16)': z.int().exactOptional(),
        'integer (format: int32)': z.int32().exactOptional(),
        'integer (format: int32, multipleOf: 2)': z
          .int32()
          .multipleOf(2)
          .meta({
            description:
              'This `integer` input has `multipleOf: 2` set on itself to control the increment/decrement value set.',
          })
          .exactOptional(),
        'integer (format: uint32)': z.uint32().exactOptional(),
        'integer (format: int64)': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        'integer (format: uint64)': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64())
          .exactOptional(),
        'number (format: float)': z.float32().exactOptional(),
        'number (format: double)': z.number().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingNumbers: t.procedure
    .input(
      z.object({
        'integer (stock)': z.int().exactOptional(),
        'integer (markdown description)': z
          .int()
          .meta({
            description:
              'This is an `integer` with a **markdown** description: [link](ref:action-object)',
          })
          .exactOptional(),
        'integer (title)': z.int().exactOptional(),
        'integer (required)': z.int().meta({ description: 'This integer should be required.' }),
        'integer (default)': z
          .int()
          .default(1234)
          .meta({ description: 'This integer has a `default` of `1234`.' })
          .exactOptional(),
        'integer (default null)': z
          .int()
          .meta({ description: 'This integer has a `default` of `null`.' })
          .exactOptional(),
        'integer (default, required)': z
          .int()
          .default(1234)
          .meta({ description: 'This integer has a `default` of `1234` and is required.' }),
        'integer (nullable)': z
          .int()
          .nullable()
          .meta({ description: 'This integer is `nullable`.' })
          .exactOptional(),
        'integer (minimum / maximum)': z
          .int()
          .min(100)
          .max(999)
          .meta({ description: 'This integer has a `minimum` of `100` and `maximum` of `999`.' })
          .exactOptional(),
        'number (stock)': z.number().exactOptional(),
        'number (markdown description)': z
          .number()
          .meta({
            description:
              'This is a `number` with a **markdown** description: [link](ref:action-object)',
          })
          .exactOptional(),
        'number (title)': z.number().exactOptional(),
        'number (required)': z.number().meta({ description: 'This number should be required.' }),
        'number (default)': z
          .number()
          .default(12.34)
          .meta({ description: 'This number has a `default` of `12.34`.' })
          .exactOptional(),
        'number (default null)': z
          .number()
          .meta({ description: 'This number has a `default` of `null`.' })
          .exactOptional(),
        'number (default, required)': z
          .number()
          .default(12.34)
          .meta({ description: 'This number has a `default` of `12.34` and is required.' }),
        'number (nullable)': z
          .number()
          .nullable()
          .meta({ description: 'This number is `nullable`..' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAnythingNumbers: t.procedure
    .input(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingBooleans: t.procedure
    .input(
      z.object({
        stock: z.boolean().exactOptional(),
        'description (markdown)': z
          .boolean()
          .meta({
            description:
              'This is a `boolean` with a **markdown** description: [link](ref:action-object)',
          })
          .exactOptional(),
        title: z.boolean().exactOptional(),
        required: z.boolean().meta({ description: 'This boolean should be required.' }),
        default: z
          .boolean()
          .default(false)
          .meta({ description: 'This boolean has a `default` of `false`.' })
          .exactOptional(),
        'default (required)': z
          .boolean()
          .default(false)
          .meta({ description: 'This boolean has a `default` of `false`.' }),
        'inferred from enum': z
          .union([z.literal(true), z.literal(false)])
          .meta({
            description:
              'Though this is missing a `type` declaration it should be treated as `boolean` because it contains an enum of `true` and `false`.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAnythingBooleans: t.procedure.input(z.boolean()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnythingArrays: t.procedure
    .input(
      z.object({
        stock: z.array(z.any()).exactOptional(),
        'with markdown description': z
          .array(z.any())
          .meta({
            description:
              'This is an `array` with a **markdown** description: [link](ref:action-object)',
          })
          .exactOptional(),
        'with title': z.array(z.any()).exactOptional(),
        'array<any>': z.array(z.any()).exactOptional(),
        'array<any> (but no `items` property)': z
          .array(z.any())
          .meta({
            description:
              'Techncally this is a malformed schema, but we support it (for legacy reasons) and repair it to have `items: {}` when we generate JSON Schema for the form.\n\nThough its supported, not all OpenAPI validators allow it though so our support may regress at some point in the future.',
          })
          .exactOptional(),
        'array<string>': z.array(z.string()).exactOptional(),
        'array<string> (with overall `null` default)': z.array(z.string()).exactOptional(),
        'array<string> (loaded via a $ref)': z.array(StringEnumSchema).exactOptional(),
        'array<integer>': z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
        'array<number>': z.array(z.float32()).exactOptional(),
        'array<boolean>': z.array(z.boolean()).exactOptional(),
        'array<object>': z
          .array(
            z.object({
              string: z.string().exactOptional(),
              integer: z.int().exactOptional(),
              number: z.number().exactOptional(),
              boolean: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        'array<object> (additionalProperties)': z.array(z.any()).exactOptional(),
        'array<array<object>>': z
          .array(z.array(z.object({ string: z.string().exactOptional() })))
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingArraysTopLevelPayloads: t.procedure
    .input(
      z.array(
        z.object({
          string: z.string().exactOptional(),
          integer: z.int().exactOptional(),
          number: z.number().exactOptional(),
          boolean: z.boolean().exactOptional(),
          array: z.array(z.any()).exactOptional(),
          object: z.any().exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAnythingArraysTopLevelPayloads: t.procedure.input(z.array(z.string())).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnythingObjects: t.procedure
    .input(
      z.object({
        object: z
          .object({
            string: z.string().exactOptional(),
            integer: z.int().exactOptional(),
            number: z.number().exactOptional(),
            object: z.object({ string: z.string().exactOptional() }).exactOptional(),
            array: z.array(z.string()).exactOptional(),
          })
          .exactOptional(),
        'object (with `title`)': z
          .object({
            string: z.string().exactOptional(),
            integer: z.int().exactOptional(),
            number: z.number().exactOptional(),
            object: z.object({ string: z.string().exactOptional() }).exactOptional(),
            array: z.array(z.string()).exactOptional(),
          })
          .exactOptional(),
        'object (without an explicit `type`)': z
          .object({
            property1: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
            property2: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
          })
          .meta({
            description:
              'Though this object is missing an explicit `type: object` property it should still be recognized as an object because it has `properties`.',
          })
          .exactOptional(),
        'object (additionalProperties)': z.any().exactOptional(),
        'object (without `properties`)': z
          .object({})
          .meta({
            description:
              'Because this object is missing a `properties` declaration we should treat it as if `additionalProperties: true` were present on it so the enduser can still use it with the form.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingCircular: t.procedure
    .input(z.object({ circular: CircularSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAnythingCircular: t.procedure.input(CircularSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnythingRawBodyTopLevelPayloads: t.procedure
    .input(z.object({ RAW_BODY: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAnythingRawBodyTopLevelPayloads: t.procedure
    .input(z.object({ RAW_BODY: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingQuirks: t.procedure
    .input(
      z.object({
        'missing type': z
          .any()
          .default('default value')
          .meta({
            description:
              'Though this request body property is missing a `type` declaration we should stil render a `string` input box so that the user can interact with it.',
          })
          .exactOptional(),
        'missing type (on completely empty schema)': z.any().exactOptional(),
        'implicit array': z
          .any()
          .meta({
            description:
              "This array property is missing an explicit `type: array` but since it has an `items` declaration we're implicitly treating it as an array.",
          })
          .exactOptional(),
        'implicit object': z
          .object({ name: z.string().default('buster').exactOptional() })
          .meta({
            description:
              "This object property is missing an explicit `type: object` but since it has an `properties` declaration we're implicitly treating it as an object.",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnythingQuirksPolymorphism: t.procedure
    .input(z.intersection(z.string(), z.int()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingQuirksPolymorphism: t.procedure
    .input(
      z.object({
        incompatible: z
          .intersection(z.string(), z.int())
          .meta({
            description:
              "This property consists of an `allOf` of a `string` and an `integer` schema. Since these two schemas are incompatible and we're unable to merge them per the `allOf` rules, we instead eliminate the `allOf` and render out a `string` instead.\n\nThis is obviously less than ideal but it assures that the user can still interact with the property.",
          })
          .exactOptional(),
        compatible: z
          .intersection(
            z.object({ name: z.string().exactOptional() }),
            z.object({
              name: z
                .any()
                .meta({ examples: ['buster'] })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Unlike the `incompatible` property above this `allOf` consists of two objects that **can** be merged.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAnythingQuirksPolymorphism: t.procedure
    .input(z.intersection(z.string(), z.int()).meta({ description: 'I am a description' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

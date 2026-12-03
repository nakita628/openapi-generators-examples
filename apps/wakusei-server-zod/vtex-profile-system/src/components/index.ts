import * as z from 'zod'

export const AddressSchema = z.object({
  administrativeAreaLevel1: z
    .string()
    .meta({
      description: 'Name of administrative area, such as the state or province.',
      examples: ['RJ'],
    }),
  countryCode: z
    .string()
    .meta({ description: 'Two letter country code.', examples: ['BR'] })
    .exactOptional(),
  countryName: z
    .string()
    .meta({ description: 'Name of the address country.', examples: ['Brasil'] }),
  locality: z
    .string()
    .meta({ description: 'Name of address locality, such as the city.', examples: ['Locality'] }),
  localityAreaLevel1: z
    .string()
    .meta({
      description: 'Name of the address locality area, such as the neighborhood or district.',
      examples: ['Locality area'],
    }),
  postalCode: z.string().meta({ description: 'Address postal code.', examples: ['20200-000'] }),
  route: z.string().meta({ description: 'Address route or street name.', examples: ['51'] }),
  streetNumber: z.string().meta({ description: 'Address street number.', examples: ['999'] }),
})

export type AddressSchema = z.infer<typeof AddressSchema>

export const ProfileSchema = z.object({
  birthDate: z
    .string()
    .meta({ description: "Client's birth date in ISO 8601 format.", examples: ['1925-11-17'] })
    .exactOptional(),
  document: z.string().meta({ description: "Client's document.", examples: ['12345678900'] }),
  documentType: z
    .string()
    .meta({ description: 'Type of document informed in `document`.', examples: ['CPF'] }),
  email: z
    .string()
    .meta({ description: "Client's email address.", examples: ['john.doe@example.com'] }),
  firstName: z.string().meta({ description: "Client's first name.", examples: ['John'] }),
  lastName: z.string().meta({ description: "Client's last name.", examples: ['Doe'] }),
})

export type ProfileSchema = z.infer<typeof ProfileSchema>

export const ProspectSchema = z.any()

export type ProspectSchema = z.infer<typeof ProspectSchema>

export const SchemaSchema = z.object({
  description: z
    .string()
    .meta({
      description: "Schema's human readable description.",
      examples: ['This schema describes a b2c customer profile.'],
    }),
  documentTTL: z
    .int()
    .meta({
      description:
        'Document time to live, in days. After this many days from its creation or update, any document cerated from this schema will be deleted.',
      examples: [1825],
    })
    .exactOptional(),
  properties: z
    .object({
      '{fieldName}': z
        .object({
          items: z
            .object({})
            .meta({
              description:
                'Object containing the type of the items if the field is an array. Typically, arrays will contain strings and will be used for fields such as `email`.',
              examples: [{ type: 'string' }],
            })
            .exactOptional(),
          pii: z
            .boolean()
            .meta({
              description: 'Indicates whether property is Personal Identifiable Information.',
              examples: [true],
            }),
          sensitive: z
            .boolean()
            .meta({
              description: 'Indicates whether property is sensitive data.',
              examples: [true],
            }),
          type: z.string().meta({ description: 'Schema property type.', examples: ['string'] }),
        })
        .meta({ description: 'Schema of any given field described in the `properties` field.' })
        .exactOptional(),
    })
    .meta({
      description:
        'Object describing each field in your desired schema. In this object, each property is a new object, describing the field according to: `type` (string); `sensitive` (boolean); `pii` (boolean) and; `items.type` (if field is array).',
    }),
  required: z
    .array(z.string().meta({ description: 'Key of a field that is rqeuired in the schema.' }))
    .meta({
      description: 'Schema required fields.',
      examples: [['firstName', 'lastName', 'email', 'document', 'documentType']],
    }),
  title: z.string().meta({ description: 'Schema title.', examples: ['Client profile schema'] }),
  type: z.string().meta({ description: 'Schema type.', examples: ['object'] }),
  'v-indexed': z
    .array(z.any())
    .meta({ description: '', examples: [['email', 'document']] })
    .exactOptional(),
  'v-unique': z
    .array(z.any())
    .meta({ description: '', examples: [['email', 'document']] })
    .exactOptional(),
  version: z
    .int()
    .meta({ description: 'Schema version.', examples: [1] })
    .exactOptional(),
})

export type SchemaSchema = z.infer<typeof SchemaSchema>

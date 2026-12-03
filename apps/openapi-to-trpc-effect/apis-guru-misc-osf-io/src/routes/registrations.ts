import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const registrationsRouter = t.router({
  getRegistrations: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRegistrationsRegistrationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registration_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRegistrationsRegistrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registration_id: Schema.String,
          attributes: Schema.Struct({
            category: Schema.optionalKey(
              Schema.Literals([
                'analysis',
                'communication',
                'data',
                'hypothesis',
                'instrumentation',
                'methods and measures',
                'procedure',
                'project',
                'software',
                'other',
              ]).annotate({ description: 'The category of the registered node.', readOnly: true }),
            ),
            collection: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                readOnly: true,
              }),
            ),
            current_user_can_comment: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                readOnly: true,
              }),
            ),
            current_user_permissions: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                readOnly: true,
              }),
            ),
            date_created: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            date_modified: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            date_registered: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The time at which this registration was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            date_withdrawn: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The description of the registered node.',
                readOnly: true,
              }),
            ),
            embargo_end_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            fork: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether or not this registration represents a fork of another node.',
                readOnly: true,
              }),
            ),
            node_license: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                readOnly: true,
              }),
            ),
            pending_embargo_approval: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                readOnly: true,
              }),
            ),
            pending_registration_approval: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not the registration is pending approval from project administrators.',
                readOnly: true,
              }),
            ),
            pending_withdrawal: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not the registration is pending approval for withdrawal from project administrators.',
                readOnly: true,
              }),
            ),
            preprint: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                readOnly: true,
              }),
            ),
            public: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether or not the registration is publicly visible.',
                readOnly: false,
              }),
            ),
            registered_meta: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A dictionary with supplemental registration questions and responses.',
                readOnly: true,
              }),
            ),
            registration: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                readOnly: true,
              }),
            ),
            registration_supplement: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The title of the registration schema this registration conforms to.',
                readOnly: true,
              }),
            ),
            tags: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'A list of strings that describe the registered node.',
                readOnly: true,
              }),
            ),
            template_from: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                readOnly: true,
              }),
            ),
            title: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The title of the registered node.',
                readOnly: true,
              }),
            ),
            withdrawal_justification: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                readOnly: true,
              }),
            ),
            withdrawn: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether or not this registration has been withdrawn.',
                readOnly: true,
              }),
            ),
          }).annotate({
            description: 'The properties of the registration entity.',
            readOnly: true,
          }),
          id: Schema.String.annotate({
            description: 'The unique identifier of the registration.',
            readOnly: true,
          }),
          links: Schema.Struct({
            html: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: "A link to the registration's page on the OSF.",
                readOnly: true,
              }),
            ),
            self: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: 'A link to the canonical API endpoint of this registration.',
                readOnly: true,
              }),
            ),
          }).annotate({
            description: 'URLs to alternative representations of the registrations entity.',
            readOnly: true,
          }),
          relationships: Schema.Struct({
            affiliated_institutions: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A link to the list of institutions this registration is affiliated with.',
                readOnly: true,
              }),
            ),
            children: Schema.optionalKey(
              Schema.String.annotate({
                description: "A link to the list of the registered node's children (components).",
                readOnly: true,
              }),
            ),
            citation: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the citation details of this registration.',
                readOnly: true,
              }),
            ),
            comments: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the list of comments on this registration.',
                readOnly: true,
              }),
            ),
            contributors: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the list of contributors on this registration.',
                readOnly: true,
              }),
            ),
            files: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A link to the list of storage providers that have been enabled on this registration.',
                readOnly: true,
              }),
            ),
            forks: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the list of nodes that are forks of this registration.',
                readOnly: true,
              }),
            ),
            identifiers: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                readOnly: true,
              }),
            ),
            linked_nodes: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the list of nodes that are linked to this registration.',
                readOnly: true,
              }),
            ),
            logs: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the list of log actions pertaining to this registration.',
                readOnly: true,
              }),
            ),
            node_links: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                readOnly: true,
              }),
            ),
            parent: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                readOnly: true,
              }),
            ),
            registered_by: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the user that initiated this registration.',
                readOnly: true,
              }),
            ),
            registered_from: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the node that this registration was registered from.',
                readOnly: true,
              }),
            ),
            registration_schema: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the metaschema that this registration conforms to.',
                readOnly: true,
              }),
            ),
            root: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                readOnly: true,
              }),
            ),
            view_only_links: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A link to the list of view only links that have been created for this registration.',
                readOnly: true,
              }),
            ),
            wikis: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the list of wiki pages for this registration.',
                readOnly: true,
              }),
            ),
          }).annotate({
            description:
              'URLs to other entities or entity collections that have a relationship to the registration entity.',
            readOnly: true,
          }),
          type: Schema.String.annotate({
            description: 'The type identifier of the registration entity (`registrations`).',
            readOnly: true,
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrationsRegistrationIdChildren: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registration_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrationsRegistrationIdCitations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registration_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrationsRegistrationIdCitationsCitationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ registration_id: Schema.String, citation_id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrationsRegistrationIdComments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registration_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrationsRegistrationIdContributors: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registration_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrationsRegistrationIdContributorsUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ registration_id: Schema.String, user_id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrationsRegistrationIdFiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registration_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrationsRegistrationIdFilesProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ registration_id: Schema.String, provider: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrationsRegistrationIdFilesProviderPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registration_id: Schema.String,
          provider: Schema.String,
          path: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrationsRegistrationIdForks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registration_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistrationsRegistrationIdForks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          registration_id: Schema.String,
          attributes: Schema.Struct({
            category: Schema.optionalKey(
              Schema.Literals([
                'analysis',
                'communication',
                'data',
                'hypothesis',
                'instrumentation',
                'methods and measures',
                'procedure',
                'project',
                'software',
                'other',
              ]).annotate({ description: 'The category of the registered node.', readOnly: true }),
            ),
            collection: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                readOnly: true,
              }),
            ),
            current_user_can_comment: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                readOnly: true,
              }),
            ),
            current_user_permissions: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                readOnly: true,
              }),
            ),
            date_created: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            date_modified: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            date_registered: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The time at which this registration was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            date_withdrawn: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The description of the registered node.',
                readOnly: true,
              }),
            ),
            embargo_end_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            fork: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether or not this registration represents a fork of another node.',
                readOnly: true,
              }),
            ),
            node_license: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                readOnly: true,
              }),
            ),
            pending_embargo_approval: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                readOnly: true,
              }),
            ),
            pending_registration_approval: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not the registration is pending approval from project administrators.',
                readOnly: true,
              }),
            ),
            pending_withdrawal: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not the registration is pending approval for withdrawal from project administrators.',
                readOnly: true,
              }),
            ),
            preprint: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                readOnly: true,
              }),
            ),
            public: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether or not the registration is publicly visible.',
                readOnly: false,
              }),
            ),
            registered_meta: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A dictionary with supplemental registration questions and responses.',
                readOnly: true,
              }),
            ),
            registration: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                readOnly: true,
              }),
            ),
            registration_supplement: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The title of the registration schema this registration conforms to.',
                readOnly: true,
              }),
            ),
            tags: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'A list of strings that describe the registered node.',
                readOnly: true,
              }),
            ),
            template_from: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                readOnly: true,
              }),
            ),
            title: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The title of the registered node.',
                readOnly: true,
              }),
            ),
            withdrawal_justification: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                readOnly: true,
              }),
            ),
            withdrawn: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether or not this registration has been withdrawn.',
                readOnly: true,
              }),
            ),
          }).annotate({
            description: 'The properties of the registration entity.',
            readOnly: true,
          }),
          id: Schema.String.annotate({
            description: 'The unique identifier of the registration.',
            readOnly: true,
          }),
          links: Schema.Struct({
            html: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: "A link to the registration's page on the OSF.",
                readOnly: true,
              }),
            ),
            self: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: 'A link to the canonical API endpoint of this registration.',
                readOnly: true,
              }),
            ),
          }).annotate({
            description: 'URLs to alternative representations of the registrations entity.',
            readOnly: true,
          }),
          relationships: Schema.Struct({
            affiliated_institutions: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A link to the list of institutions this registration is affiliated with.',
                readOnly: true,
              }),
            ),
            children: Schema.optionalKey(
              Schema.String.annotate({
                description: "A link to the list of the registered node's children (components).",
                readOnly: true,
              }),
            ),
            citation: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the citation details of this registration.',
                readOnly: true,
              }),
            ),
            comments: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the list of comments on this registration.',
                readOnly: true,
              }),
            ),
            contributors: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the list of contributors on this registration.',
                readOnly: true,
              }),
            ),
            files: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A link to the list of storage providers that have been enabled on this registration.',
                readOnly: true,
              }),
            ),
            forks: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the list of nodes that are forks of this registration.',
                readOnly: true,
              }),
            ),
            identifiers: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                readOnly: true,
              }),
            ),
            linked_nodes: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the list of nodes that are linked to this registration.',
                readOnly: true,
              }),
            ),
            logs: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the list of log actions pertaining to this registration.',
                readOnly: true,
              }),
            ),
            node_links: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                readOnly: true,
              }),
            ),
            parent: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                readOnly: true,
              }),
            ),
            registered_by: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the user that initiated this registration.',
                readOnly: true,
              }),
            ),
            registered_from: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the node that this registration was registered from.',
                readOnly: true,
              }),
            ),
            registration_schema: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the metaschema that this registration conforms to.',
                readOnly: true,
              }),
            ),
            root: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                readOnly: true,
              }),
            ),
            view_only_links: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A link to the list of view only links that have been created for this registration.',
                readOnly: true,
              }),
            ),
            wikis: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the list of wiki pages for this registration.',
                readOnly: true,
              }),
            ),
          }).annotate({
            description:
              'URLs to other entities or entity collections that have a relationship to the registration entity.',
            readOnly: true,
          }),
          type: Schema.String.annotate({
            description: 'The type identifier of the registration entity (`registrations`).',
            readOnly: true,
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrationsRegistrationIdIdentifiers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registration_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrationsRegistrationIdInstitutions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registration_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrationsRegistrationIdLinkedNodes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registration_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrationsRegistrationIdLogs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registration_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrationsRegistrationIdViewOnlyLinks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registration_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrationsRegistrationIdViewOnlyLinksLinkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ registration_id: Schema.String, link_id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrationsRegistrationIdWikis: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ registration_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { type } from 'arktype'

export const AddFacetToObjectResponseSchema = type({})

export type AddFacetToObjectResponseSchema = typeof AddFacetToObjectResponseSchema.infer

export const ArnSchema = type('string')

export type ArnSchema = typeof ArnSchema.infer

export const FacetNameSchema = type('string')
  .and(/^[a-zA-Z0-9._-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type FacetNameSchema = typeof FacetNameSchema.infer

export const AttributeNameSchema = type('string')
  .and(/^[a-zA-Z0-9._:-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 230 || ctx.mustBe('at most 230 characters'))

export type AttributeNameSchema = typeof AttributeNameSchema.infer

export const AttributeKeySchema = type({
  SchemaArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the schema that contains the facet and attribute.',
    ),
  ),
  FacetName: type(FacetNameSchema).and(
    type('unknown').describe('The name of the facet that the attribute exists within.'),
  ),
  Name: type(AttributeNameSchema).and(type('unknown').describe('The name of the attribute.')),
}).describe('A unique identifier for an attribute.')

export type AttributeKeySchema = typeof AttributeKeySchema.infer

export const StringAttributeValueSchema = type('string')

export type StringAttributeValueSchema = typeof StringAttributeValueSchema.infer

export const BinaryAttributeValueSchema = type('string')

export type BinaryAttributeValueSchema = typeof BinaryAttributeValueSchema.infer

export const BooleanAttributeValueSchema = type('boolean')

export type BooleanAttributeValueSchema = typeof BooleanAttributeValueSchema.infer

export const NumberAttributeValueSchema = type('string')

export type NumberAttributeValueSchema = typeof NumberAttributeValueSchema.infer

export const DatetimeAttributeValueSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DatetimeAttributeValueSchema = typeof DatetimeAttributeValueSchema.infer

export const TypedAttributeValueSchema = type({
  'StringValue?': type(StringAttributeValueSchema).and(
    type('unknown').describe('A string data value.'),
  ),
  'BinaryValue?': type(BinaryAttributeValueSchema).and(
    type('unknown').describe('A binary data value.'),
  ),
  'BooleanValue?': type(BooleanAttributeValueSchema).and(
    type('unknown').describe('A Boolean data value.'),
  ),
  'NumberValue?': type(NumberAttributeValueSchema).and(
    type('unknown').describe('A number data value.'),
  ),
  'DatetimeValue?': type(DatetimeAttributeValueSchema).and(
    type('unknown').describe('A date and time value.'),
  ),
}).describe(
  'Represents the data for a typed attribute. You can set one, and only one, of the elements. Each attribute in an item is a name-value pair. Attributes have a single value.',
)

export type TypedAttributeValueSchema = typeof TypedAttributeValueSchema.infer

export const AttributeKeyAndValueSchema = type({
  Key: type(AttributeKeySchema).and(type('unknown').describe('The key of the attribute.')),
  Value: type(TypedAttributeValueSchema).and(
    type('unknown').describe('The value of the attribute.'),
  ),
}).describe('The combination of an attribute key and an attribute value.')

export type AttributeKeyAndValueSchema = typeof AttributeKeyAndValueSchema.infer

export const SelectorObjectReferenceSchema = type('string')

export type SelectorObjectReferenceSchema = typeof SelectorObjectReferenceSchema.infer

export const InternalServiceExceptionSchema = type('unknown')

export type InternalServiceExceptionSchema = typeof InternalServiceExceptionSchema.infer

export const InvalidArnExceptionSchema = type('unknown')

export type InvalidArnExceptionSchema = typeof InvalidArnExceptionSchema.infer

export const RetryableConflictExceptionSchema = type('unknown')

export type RetryableConflictExceptionSchema = typeof RetryableConflictExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationExceptionSchema = typeof ValidationExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededExceptionSchema = typeof LimitExceededExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedExceptionSchema = typeof AccessDeniedExceptionSchema.infer

export const DirectoryNotEnabledExceptionSchema = type('unknown')

export type DirectoryNotEnabledExceptionSchema = typeof DirectoryNotEnabledExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const FacetValidationExceptionSchema = type('unknown')

export type FacetValidationExceptionSchema = typeof FacetValidationExceptionSchema.infer

export const ApplySchemaResponseSchema = type({
  'AppliedSchemaArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The applied schema ARN that is associated with the copied schema in the <a>Directory</a>. You can use this ARN to describe the schema information applied on this directory. For more information, see <a>arns</a>.',
    ),
  ),
  'DirectoryArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN that is associated with the <a>Directory</a>. For more information, see <a>arns</a>.',
    ),
  ),
})

export type ApplySchemaResponseSchema = typeof ApplySchemaResponseSchema.infer

export const SchemaAlreadyExistsExceptionSchema = type('unknown')

export type SchemaAlreadyExistsExceptionSchema = typeof SchemaAlreadyExistsExceptionSchema.infer

export const InvalidAttachmentExceptionSchema = type('unknown')

export type InvalidAttachmentExceptionSchema = typeof InvalidAttachmentExceptionSchema.infer

export const ObjectIdentifierSchema = type('string')

export type ObjectIdentifierSchema = typeof ObjectIdentifierSchema.infer

export const AttachObjectResponseSchema = type({
  'AttachedObjectIdentifier?': type(ObjectIdentifierSchema).and(
    type('unknown').describe(
      'The attached <code>ObjectIdentifier</code>, which is the child <code>ObjectIdentifier</code>.',
    ),
  ),
})

export type AttachObjectResponseSchema = typeof AttachObjectResponseSchema.infer

export const LinkNameAlreadyInUseExceptionSchema = type('unknown')

export type LinkNameAlreadyInUseExceptionSchema = typeof LinkNameAlreadyInUseExceptionSchema.infer

export const AttachPolicyResponseSchema = type({})

export type AttachPolicyResponseSchema = typeof AttachPolicyResponseSchema.infer

export const NotPolicyExceptionSchema = type('unknown')

export type NotPolicyExceptionSchema = typeof NotPolicyExceptionSchema.infer

export const AttachToIndexResponseSchema = type({
  'AttachedObjectIdentifier?': type(ObjectIdentifierSchema).and(
    type('unknown').describe(
      'The <code>ObjectIdentifier</code> of the object that was attached to the index.',
    ),
  ),
})

export type AttachToIndexResponseSchema = typeof AttachToIndexResponseSchema.infer

export const IndexedAttributeMissingExceptionSchema = type('unknown')

export type IndexedAttributeMissingExceptionSchema =
  typeof IndexedAttributeMissingExceptionSchema.infer

export const NotIndexExceptionSchema = type('unknown')

export type NotIndexExceptionSchema = typeof NotIndexExceptionSchema.infer

export const TypedLinkNameSchema = type('string').and(/^[a-zA-Z0-9._-]*$/)

export type TypedLinkNameSchema = typeof TypedLinkNameSchema.infer

export const TypedLinkSchemaAndFacetNameSchema = type({
  SchemaArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
    ),
  ),
  TypedLinkName: type(TypedLinkNameSchema).and(
    type('unknown').describe('The unique name of the typed link facet.'),
  ),
}).describe('Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.')

export type TypedLinkSchemaAndFacetNameSchema = typeof TypedLinkSchemaAndFacetNameSchema.infer

export const ObjectReferenceSchema = type({
  'Selector?': type(SelectorObjectReferenceSchema).and(
    type('unknown').describe(
      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
    ),
  ),
}).describe('The reference that identifies an object.')

export type ObjectReferenceSchema = typeof ObjectReferenceSchema.infer

export const AttributeNameAndValueSchema = type({
  AttributeName: type(AttributeNameSchema).and(
    type('unknown').describe('The attribute name of the typed link.'),
  ),
  Value: type(TypedAttributeValueSchema).and(
    type('unknown').describe('The value for the typed link.'),
  ),
}).describe('Identifies the attribute name and value for a typed link.')

export type AttributeNameAndValueSchema = typeof AttributeNameAndValueSchema.infer

export const AttributeNameAndValueListSchema = type(AttributeNameAndValueSchema).array()

export type AttributeNameAndValueListSchema = typeof AttributeNameAndValueListSchema.infer

export const TypedLinkSpecifierSchema = type({
  TypedLinkFacet: type(TypedLinkSchemaAndFacetNameSchema).and(
    type('unknown').describe(
      'Identifies the typed link facet that is associated with the typed link.',
    ),
  ),
  SourceObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('Identifies the source object that the typed link will attach to.'),
  ),
  TargetObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('Identifies the target object that the typed link will attach to.'),
  ),
  IdentityAttributeValues: type(AttributeNameAndValueListSchema).and(
    type('unknown').describe('Identifies the attribute value to update.'),
  ),
}).describe(
  'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
)

export type TypedLinkSpecifierSchema = typeof TypedLinkSpecifierSchema.infer

export const AttachTypedLinkResponseSchema = type({
  'TypedLinkSpecifier?': type(TypedLinkSpecifierSchema).and(
    type('unknown').describe('Returns a typed link specifier as output.'),
  ),
})

export type AttachTypedLinkResponseSchema = typeof AttachTypedLinkResponseSchema.infer

export const AttributeKeyAndValueListSchema = type(AttributeKeyAndValueSchema).array()

export type AttributeKeyAndValueListSchema = typeof AttributeKeyAndValueListSchema.infer

export const NextTokenSchema = type('string')

export type NextTokenSchema = typeof NextTokenSchema.infer

export const BatchListObjectAttributesResponseSchema = type({
  'Attributes?': type(AttributeKeyAndValueListSchema).and(
    type('unknown').describe(
      'The attributes map that is associated with the object. <code>AttributeArn</code> is the key; attribute value is the value.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
}).describe('Represents the output of a <a>ListObjectAttributes</a> response operation.')

export type BatchListObjectAttributesResponseSchema =
  typeof BatchListObjectAttributesResponseSchema.infer

export const LinkNameToObjectIdentifierMapSchema = type({ '[string]': ObjectIdentifierSchema })

export type LinkNameToObjectIdentifierMapSchema = typeof LinkNameToObjectIdentifierMapSchema.infer

export const BatchListObjectChildrenResponseSchema = type({
  'Children?': type(LinkNameToObjectIdentifierMapSchema).and(
    type('unknown').describe(
      'The children structure, which is a map with the key as the <code>LinkName</code> and <code>ObjectIdentifier</code> as the value.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
}).describe('Represents the output of a <a>ListObjectChildren</a> response operation.')

export type BatchListObjectChildrenResponseSchema =
  typeof BatchListObjectChildrenResponseSchema.infer

export const SchemaFacetSchema = type({
  'SchemaArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
    ),
  ),
  'FacetName?': type(FacetNameSchema).and(
    type('unknown').describe(
      'The name of the facet. If this value is set, SchemaArn must also be set.',
    ),
  ),
}).describe('A facet.')

export type SchemaFacetSchema = typeof SchemaFacetSchema.infer

export const SchemaFacetListSchema = type(SchemaFacetSchema).array()

export type SchemaFacetListSchema = typeof SchemaFacetListSchema.infer

export const BatchGetObjectInformationResponseSchema = type({
  'SchemaFacets?': type(SchemaFacetListSchema).and(
    type('unknown').describe('The facets attached to the specified object.'),
  ),
  'ObjectIdentifier?': type(ObjectIdentifierSchema).and(
    type('unknown').describe('The <code>ObjectIdentifier</code> of the specified object.'),
  ),
}).describe('Represents the output of a <a>GetObjectInformation</a> response operation.')

export type BatchGetObjectInformationResponseSchema =
  typeof BatchGetObjectInformationResponseSchema.infer

export const BatchGetObjectAttributesResponseSchema = type({
  'Attributes?': type(AttributeKeyAndValueListSchema).and(
    type('unknown').describe('The attribute values that are associated with an object.'),
  ),
}).describe('Represents the output of a <a>GetObjectAttributes</a> response operation.')

export type BatchGetObjectAttributesResponseSchema =
  typeof BatchGetObjectAttributesResponseSchema.infer

export const IndexAttachmentSchema = type({
  'IndexedAttributes?': type(AttributeKeyAndValueListSchema).and(
    type('unknown').describe('The indexed attribute values.'),
  ),
  'ObjectIdentifier?': type(ObjectIdentifierSchema).and(
    type('unknown').describe(
      'In response to <a>ListIndex</a>, the <code>ObjectIdentifier</code> of the object attached to the index. In response to <a>ListAttachedIndices</a>, the <code>ObjectIdentifier</code> of the index attached to the object. This field will always contain the <code>ObjectIdentifier</code> of the object on the opposite side of the attachment specified in the query.',
    ),
  ),
}).describe('Represents an index and an attached object.')

export type IndexAttachmentSchema = typeof IndexAttachmentSchema.infer

export const IndexAttachmentListSchema = type(IndexAttachmentSchema).array()

export type IndexAttachmentListSchema = typeof IndexAttachmentListSchema.infer

export const BatchListAttachedIndicesResponseSchema = type({
  'IndexAttachments?': type(IndexAttachmentListSchema).and(
    type('unknown').describe('The indices attached to the specified object.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
}).describe('Represents the output of a <a>ListAttachedIndices</a> response operation.')

export type BatchListAttachedIndicesResponseSchema =
  typeof BatchListAttachedIndicesResponseSchema.infer

export const PathStringSchema = type('string')

export type PathStringSchema = typeof PathStringSchema.infer

export const ObjectIdentifierListSchema = type(ObjectIdentifierSchema).array()

export type ObjectIdentifierListSchema = typeof ObjectIdentifierListSchema.infer

export const PathToObjectIdentifiersSchema = type({
  'Path?': type(PathStringSchema).and(
    type('unknown').describe(
      'The path that is used to identify the object starting from directory root.',
    ),
  ),
  'ObjectIdentifiers?': type(ObjectIdentifierListSchema).and(
    type('unknown').describe(
      'Lists <code>ObjectIdentifiers</code> starting from directory root to the object in the request.',
    ),
  ),
}).describe(
  'Returns the path to the <code>ObjectIdentifiers</code> that is associated with the directory.',
)

export type PathToObjectIdentifiersSchema = typeof PathToObjectIdentifiersSchema.infer

export const PathToObjectIdentifiersListSchema = type(PathToObjectIdentifiersSchema).array()

export type PathToObjectIdentifiersListSchema = typeof PathToObjectIdentifiersListSchema.infer

export const BatchListObjectParentPathsResponseSchema = type({
  'PathToObjectIdentifiersList?': type(PathToObjectIdentifiersListSchema).and(
    type('unknown').describe(
      'Returns the path to the <code>ObjectIdentifiers</code> that are associated with the directory.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
}).describe('Represents the output of a <a>ListObjectParentPaths</a> response operation.')

export type BatchListObjectParentPathsResponseSchema =
  typeof BatchListObjectParentPathsResponseSchema.infer

export const BatchListObjectPoliciesResponseSchema = type({
  'AttachedPolicyIds?': type(ObjectIdentifierListSchema).and(
    type('unknown').describe(
      'A list of policy <code>ObjectIdentifiers</code>, that are attached to the object.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
}).describe('Represents the output of a <a>ListObjectPolicies</a> response operation.')

export type BatchListObjectPoliciesResponseSchema =
  typeof BatchListObjectPoliciesResponseSchema.infer

export const BatchListPolicyAttachmentsResponseSchema = type({
  'ObjectIdentifiers?': type(ObjectIdentifierListSchema).and(
    type('unknown').describe(
      'A list of <code>ObjectIdentifiers</code> to which the policy is attached.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
}).describe('Represents the output of a <a>ListPolicyAttachments</a> response operation.')

export type BatchListPolicyAttachmentsResponseSchema =
  typeof BatchListPolicyAttachmentsResponseSchema.infer

export const PolicyTypeSchema = type('string')

export type PolicyTypeSchema = typeof PolicyTypeSchema.infer

export const PolicyAttachmentSchema = type({
  'PolicyId?': type(ObjectIdentifierSchema).and(
    type('unknown').describe('The ID of <code>PolicyAttachment</code>.'),
  ),
  'ObjectIdentifier?': type(ObjectIdentifierSchema).and(
    type('unknown').describe(
      'The <code>ObjectIdentifier</code> that is associated with <code>PolicyAttachment</code>.',
    ),
  ),
  'PolicyType?': type(PolicyTypeSchema).and(
    type('unknown').describe(
      'The type of policy that can be associated with <code>PolicyAttachment</code>.',
    ),
  ),
}).describe(
  'Contains the <code>PolicyType</code>, <code>PolicyId</code>, and the <code>ObjectIdentifier</code> to which it is attached. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
)

export type PolicyAttachmentSchema = typeof PolicyAttachmentSchema.infer

export const PolicyAttachmentListSchema = type(PolicyAttachmentSchema).array()

export type PolicyAttachmentListSchema = typeof PolicyAttachmentListSchema.infer

export const PolicyToPathSchema = type({
  'Path?': type(PathStringSchema).and(
    type('unknown').describe('The path that is referenced from the root.'),
  ),
  'Policies?': type(PolicyAttachmentListSchema).and(
    type('unknown').describe('List of policy objects.'),
  ),
}).describe(
  'Used when a regular object exists in a <a>Directory</a> and you want to find all of the policies that are associated with that object and the parent to that object.',
)

export type PolicyToPathSchema = typeof PolicyToPathSchema.infer

export const PolicyToPathListSchema = type(PolicyToPathSchema).array()

export type PolicyToPathListSchema = typeof PolicyToPathListSchema.infer

export const BatchLookupPolicyResponseSchema = type({
  'PolicyToPathList?': type(PolicyToPathListSchema).and(
    type('unknown').describe(
      'Provides list of path to policies. Policies contain <code>PolicyId</code>, <code>ObjectIdentifier</code>, and <code>PolicyType</code>. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
}).describe('Represents the output of a <a>LookupPolicy</a> response operation.')

export type BatchLookupPolicyResponseSchema = typeof BatchLookupPolicyResponseSchema.infer

export const BatchListIndexResponseSchema = type({
  'IndexAttachments?': type(IndexAttachmentListSchema).and(
    type('unknown').describe('The objects and indexed values attached to the index.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
}).describe('Represents the output of a <a>ListIndex</a> response operation.')

export type BatchListIndexResponseSchema = typeof BatchListIndexResponseSchema.infer

export const TypedLinkSpecifierListSchema = type(TypedLinkSpecifierSchema).array()

export type TypedLinkSpecifierListSchema = typeof TypedLinkSpecifierListSchema.infer

export const BatchListOutgoingTypedLinksResponseSchema = type({
  'TypedLinkSpecifiers?': type(TypedLinkSpecifierListSchema).and(
    type('unknown').describe('Returns a typed link specifier as output.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
}).describe('Represents the output of a <a>ListOutgoingTypedLinks</a> response operation.')

export type BatchListOutgoingTypedLinksResponseSchema =
  typeof BatchListOutgoingTypedLinksResponseSchema.infer

export const BatchListIncomingTypedLinksResponseSchema = type({
  'LinkSpecifiers?': type(TypedLinkSpecifierListSchema).and(
    type('unknown').describe('Returns one or more typed link specifiers as output.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
}).describe('Represents the output of a <a>ListIncomingTypedLinks</a> response operation.')

export type BatchListIncomingTypedLinksResponseSchema =
  typeof BatchListIncomingTypedLinksResponseSchema.infer

export const BatchGetLinkAttributesResponseSchema = type({
  'Attributes?': type(AttributeKeyAndValueListSchema).and(
    type('unknown').describe('The attributes that are associated with the typed link.'),
  ),
}).describe('Represents the output of a <a>GetLinkAttributes</a> response operation.')

export type BatchGetLinkAttributesResponseSchema = typeof BatchGetLinkAttributesResponseSchema.infer

export const LinkNameSchema = type('string')
  .and(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type LinkNameSchema = typeof LinkNameSchema.infer

export const ObjectIdentifierAndLinkNameTupleSchema = type({
  'ObjectIdentifier?': type(ObjectIdentifierSchema).and(
    type('unknown').describe('The ID that is associated with the object.'),
  ),
  'LinkName?': type(LinkNameSchema).and(
    type('unknown').describe('The name of the link between the parent and the child object.'),
  ),
}).describe('A pair of ObjectIdentifier and LinkName.')

export type ObjectIdentifierAndLinkNameTupleSchema =
  typeof ObjectIdentifierAndLinkNameTupleSchema.infer

export const ObjectIdentifierAndLinkNameListSchema = type(
  ObjectIdentifierAndLinkNameTupleSchema,
).array()

export type ObjectIdentifierAndLinkNameListSchema =
  typeof ObjectIdentifierAndLinkNameListSchema.infer

export const BatchListObjectParentsResponseSchema = type({
  'ParentLinks?': type(ObjectIdentifierAndLinkNameListSchema).and(
    type('unknown').describe('Returns a list of parent reference and LinkName Tuples.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
}).describe('Represents the output of a <a>ListObjectParents</a> response operation.')

export type BatchListObjectParentsResponseSchema = typeof BatchListObjectParentsResponseSchema.infer

export const BatchReadSuccessfulResponseSchema = type({
  'ListObjectAttributes?': type(BatchListObjectAttributesResponseSchema).and(
    type('unknown').describe('Lists all attributes that are associated with an object.'),
  ),
  'ListObjectChildren?': type(BatchListObjectChildrenResponseSchema).and(
    type('unknown').describe(
      'Returns a paginated list of child objects that are associated with a given object.',
    ),
  ),
  'GetObjectInformation?': type(BatchGetObjectInformationResponseSchema).and(
    type('unknown').describe('Retrieves metadata about an object.'),
  ),
  'GetObjectAttributes?': type(BatchGetObjectAttributesResponseSchema).and(
    type('unknown').describe(
      'Retrieves attributes within a facet that are associated with an object.',
    ),
  ),
  'ListAttachedIndices?': type(BatchListAttachedIndicesResponseSchema).and(
    type('unknown').describe('Lists indices attached to an object.'),
  ),
  'ListObjectParentPaths?': type(BatchListObjectParentPathsResponseSchema).and(
    type('unknown').describe(
      'Retrieves all available parent paths for any object type such as node, leaf node, policy node, and index node objects. For more information about objects, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directorystructure.html">Directory Structure</a>.',
    ),
  ),
  'ListObjectPolicies?': type(BatchListObjectPoliciesResponseSchema).and(
    type('unknown').describe('Returns policies attached to an object in pagination fashion.'),
  ),
  'ListPolicyAttachments?': type(BatchListPolicyAttachmentsResponseSchema).and(
    type('unknown').describe(
      'Returns all of the <code>ObjectIdentifiers</code> to which a given policy is attached.',
    ),
  ),
  'LookupPolicy?': type(BatchLookupPolicyResponseSchema).and(
    type('unknown').describe(
      'Lists all policies from the root of the <a>Directory</a> to the object specified. If there are no policies present, an empty list is returned. If policies are present, and if some objects don\'t have the policies attached, it returns the <code>ObjectIdentifier</code> for such objects. If policies are present, it returns <code>ObjectIdentifier</code>, <code>policyId</code>, and <code>policyType</code>. Paths that don\'t lead to the root from the target object are ignored. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
    ),
  ),
  'ListIndex?': type(BatchListIndexResponseSchema).and(
    type('unknown').describe('Lists objects attached to the specified index.'),
  ),
  'ListOutgoingTypedLinks?': type(BatchListOutgoingTypedLinksResponseSchema).and(
    type('unknown').describe(
      'Returns a paginated list of all the outgoing <a>TypedLinkSpecifier</a> information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
    ),
  ),
  'ListIncomingTypedLinks?': type(BatchListIncomingTypedLinksResponseSchema).and(
    type('unknown').describe(
      'Returns a paginated list of all the incoming <a>TypedLinkSpecifier</a> information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
    ),
  ),
  'GetLinkAttributes?': type(BatchGetLinkAttributesResponseSchema).and(
    type('unknown').describe('The list of attributes to retrieve from the typed link.'),
  ),
  'ListObjectParents?': type(BatchListObjectParentsResponseSchema).and(
    type('unknown').describe('The list of parent objects to retrieve.'),
  ),
}).describe('Represents the output of a <code>BatchRead</code> success response operation.')

export type BatchReadSuccessfulResponseSchema = typeof BatchReadSuccessfulResponseSchema.infer

export const BatchReadExceptionTypeSchema = type(
  "'ValidationException' | 'InvalidArnException' | 'ResourceNotFoundException' | 'InvalidNextTokenException' | 'AccessDeniedException' | 'NotNodeException' | 'FacetValidationException' | 'CannotListParentOfRootException' | 'NotIndexException' | 'NotPolicyException' | 'DirectoryNotEnabledException' | 'LimitExceededException' | 'InternalServiceException'",
)

export type BatchReadExceptionTypeSchema = typeof BatchReadExceptionTypeSchema.infer

export const ExceptionMessageSchema = type('string')

export type ExceptionMessageSchema = typeof ExceptionMessageSchema.infer

export const BatchReadExceptionSchema = type({
  'Type?': type(BatchReadExceptionTypeSchema).and(
    type('unknown').describe('A type of exception, such as <code>InvalidArnException</code>.'),
  ),
  'Message?': type(ExceptionMessageSchema).and(
    type('unknown').describe('An exception message that is associated with the failure.'),
  ),
}).describe('The batch read exception structure, which contains the exception type and message.')

export type BatchReadExceptionSchema = typeof BatchReadExceptionSchema.infer

export const BatchReadOperationResponseSchema = type({
  'SuccessfulResponse?': type(BatchReadSuccessfulResponseSchema).and(
    type('unknown').describe('Identifies which operation in a batch has succeeded.'),
  ),
  'ExceptionResponse?': type(BatchReadExceptionSchema).and(
    type('unknown').describe('Identifies which operation in a batch has failed.'),
  ),
}).describe('Represents the output of a <code>BatchRead</code> response operation.')

export type BatchReadOperationResponseSchema = typeof BatchReadOperationResponseSchema.infer

export const BatchReadOperationResponseListSchema = type(BatchReadOperationResponseSchema).array()

export type BatchReadOperationResponseListSchema = typeof BatchReadOperationResponseListSchema.infer

export const BatchReadResponseSchema = type({
  'Responses?': type(BatchReadOperationResponseListSchema).and(
    type('unknown').describe('A list of all the responses for each batch read.'),
  ),
})

export type BatchReadResponseSchema = typeof BatchReadResponseSchema.infer

export const NumberResultsSchema = type('number.integer >= 1')

export type NumberResultsSchema = typeof NumberResultsSchema.infer

export const BatchListObjectAttributesSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('Reference of the object whose attributes need to be listed.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to be retrieved in a single call. This is an approximate number.',
    ),
  ),
  'FacetFilter?': type(SchemaFacetSchema).and(
    type('unknown').describe(
      'Used to filter the list of object attributes that are associated with a certain facet.',
    ),
  ),
}).describe('Represents the output of a <a>ListObjectAttributes</a> operation.')

export type BatchListObjectAttributesSchema = typeof BatchListObjectAttributesSchema.infer

export const BatchListObjectChildrenSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('Reference of the object for which child objects are being listed.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe(
      'Maximum number of items to be retrieved in a single call. This is an approximate number.',
    ),
  ),
}).describe('Represents the output of a <a>ListObjectChildren</a> operation.')

export type BatchListObjectChildrenSchema = typeof BatchListObjectChildrenSchema.infer

export const BatchListAttachedIndicesSchema = type({
  TargetReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('A reference to the object that has indices attached.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe('The maximum number of results to retrieve.'),
  ),
}).describe(
  'Lists indices attached to an object inside a <a>BatchRead</a> operation. For more information, see <a>ListAttachedIndices</a> and <a>BatchReadRequest$Operations</a>.',
)

export type BatchListAttachedIndicesSchema = typeof BatchListAttachedIndicesSchema.infer

export const BatchListObjectParentPathsSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'The reference that identifies the object whose attributes will be listed.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe('The maximum number of results to retrieve.'),
  ),
}).describe(
  'Retrieves all available parent paths for any object type such as node, leaf node, policy node, and index node objects inside a <a>BatchRead</a> operation. For more information, see <a>ListObjectParentPaths</a> and <a>BatchReadRequest$Operations</a>.',
)

export type BatchListObjectParentPathsSchema = typeof BatchListObjectParentPathsSchema.infer

export const BatchGetObjectInformationSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('A reference to the object.'),
  ),
}).describe(
  'Retrieves metadata about an object inside a <a>BatchRead</a> operation. For more information, see <a>GetObjectInformation</a> and <a>BatchReadRequest$Operations</a>.',
)

export type BatchGetObjectInformationSchema = typeof BatchGetObjectInformationSchema.infer

export const AttributeNameListSchema = type(AttributeNameSchema).array()

export type AttributeNameListSchema = typeof AttributeNameListSchema.infer

export const BatchGetObjectAttributesSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'Reference that identifies the object whose attributes will be retrieved.',
    ),
  ),
  SchemaFacet: type(SchemaFacetSchema).and(
    type('unknown').describe(
      'Identifier for the facet whose attributes will be retrieved. See <a>SchemaFacet</a> for details.',
    ),
  ),
  AttributeNames: type(AttributeNameListSchema).and(
    type('unknown').describe('List of attribute names whose values will be retrieved.'),
  ),
}).describe(
  'Retrieves attributes within a facet that are associated with an object inside an <a>BatchRead</a> operation. For more information, see <a>GetObjectAttributes</a> and <a>BatchReadRequest$Operations</a>.',
)

export type BatchGetObjectAttributesSchema = typeof BatchGetObjectAttributesSchema.infer

export const BatchListObjectParentsSchema = type({
  ObjectReference: ObjectReferenceSchema,
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to be retrieved in a single call. This is an approximate number.',
    ),
  ),
}).describe('Lists parent objects that are associated with a given object in pagination fashion.')

export type BatchListObjectParentsSchema = typeof BatchListObjectParentsSchema.infer

export const BatchListObjectPoliciesSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'The reference that identifies the object whose attributes will be listed.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe('The maximum number of results to retrieve.'),
  ),
}).describe(
  'Returns policies attached to an object in pagination fashion inside a <a>BatchRead</a> operation. For more information, see <a>ListObjectPolicies</a> and <a>BatchReadRequest$Operations</a>.',
)

export type BatchListObjectPoliciesSchema = typeof BatchListObjectPoliciesSchema.infer

export const BatchListPolicyAttachmentsSchema = type({
  PolicyReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('The reference that identifies the policy object.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe('The maximum number of results to retrieve.'),
  ),
}).describe(
  'Returns all of the <code>ObjectIdentifiers</code> to which a given policy is attached inside a <a>BatchRead</a> operation. For more information, see <a>ListPolicyAttachments</a> and <a>BatchReadRequest$Operations</a>.',
)

export type BatchListPolicyAttachmentsSchema = typeof BatchListPolicyAttachmentsSchema.infer

export const BatchLookupPolicySchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'Reference that identifies the object whose policies will be looked up.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe('The maximum number of results to retrieve.'),
  ),
}).describe(
  'Lists all policies from the root of the Directory to the object specified inside a <a>BatchRead</a> operation. For more information, see <a>LookupPolicy</a> and <a>BatchReadRequest$Operations</a>.',
)

export type BatchLookupPolicySchema = typeof BatchLookupPolicySchema.infer

export const RangeModeSchema = type(
  "'FIRST' | 'LAST' | 'LAST_BEFORE_MISSING_VALUES' | 'INCLUSIVE' | 'EXCLUSIVE'",
)

export type RangeModeSchema = typeof RangeModeSchema.infer

export const TypedAttributeValueRangeSchema = type({
  StartMode: type(RangeModeSchema).and(
    type('unknown').describe('The inclusive or exclusive range start.'),
  ),
  'StartValue?': type(TypedAttributeValueSchema).and(
    type('unknown').describe('The value to start the range at.'),
  ),
  EndMode: type(RangeModeSchema).and(
    type('unknown').describe('The inclusive or exclusive range end.'),
  ),
  'EndValue?': type(TypedAttributeValueSchema).and(
    type('unknown').describe('The attribute value to terminate the range at.'),
  ),
}).describe(
  'A range of attribute values. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_range_filters.html">Range Filters</a>.',
)

export type TypedAttributeValueRangeSchema = typeof TypedAttributeValueRangeSchema.infer

export const ObjectAttributeRangeSchema = type({
  'AttributeKey?': type(AttributeKeySchema).and(
    type('unknown').describe('The key of the attribute that the attribute range covers.'),
  ),
  'Range?': type(TypedAttributeValueRangeSchema).and(
    type('unknown').describe('The range of attribute values being selected.'),
  ),
}).describe('A range of attributes.')

export type ObjectAttributeRangeSchema = typeof ObjectAttributeRangeSchema.infer

export const ObjectAttributeRangeListSchema = type(ObjectAttributeRangeSchema).array()

export type ObjectAttributeRangeListSchema = typeof ObjectAttributeRangeListSchema.infer

export const BatchListIndexSchema = type({
  'RangesOnIndexedValues?': type(ObjectAttributeRangeListSchema).and(
    type('unknown').describe('Specifies the ranges of indexed values that you want to query.'),
  ),
  IndexReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('The reference to the index to list.'),
  ),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe('The maximum number of results to retrieve.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
}).describe(
  'Lists objects attached to the specified index inside a <a>BatchRead</a> operation. For more information, see <a>ListIndex</a> and <a>BatchReadRequest$Operations</a>.',
)

export type BatchListIndexSchema = typeof BatchListIndexSchema.infer

export const TypedLinkAttributeRangeSchema = type({
  'AttributeName?': type(AttributeNameSchema).and(
    type('unknown').describe('The unique name of the typed link attribute.'),
  ),
  Range: type(TypedAttributeValueRangeSchema).and(
    type('unknown').describe('The range of attribute values that are being selected.'),
  ),
}).describe('Identifies the range of attributes that are used by a specified filter.')

export type TypedLinkAttributeRangeSchema = typeof TypedLinkAttributeRangeSchema.infer

export const TypedLinkAttributeRangeListSchema = type(TypedLinkAttributeRangeSchema).array()

export type TypedLinkAttributeRangeListSchema = typeof TypedLinkAttributeRangeListSchema.infer

export const BatchListOutgoingTypedLinksSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'The reference that identifies the object whose attributes will be listed.',
    ),
  ),
  'FilterAttributeRanges?': type(TypedLinkAttributeRangeListSchema).and(
    type('unknown').describe(
      'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
    ),
  ),
  'FilterTypedLink?': type(TypedLinkSchemaAndFacetNameSchema).and(
    type('unknown').describe(
      'Filters are interpreted in the order of the attributes defined on the typed link facet, not the order they are supplied to any API calls.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe('The maximum number of results to retrieve.'),
  ),
}).describe(
  'Returns a paginated list of all the outgoing <a>TypedLinkSpecifier</a> information for an object inside a <a>BatchRead</a> operation. For more information, see <a>ListOutgoingTypedLinks</a> and <a>BatchReadRequest$Operations</a>.',
)

export type BatchListOutgoingTypedLinksSchema = typeof BatchListOutgoingTypedLinksSchema.infer

export const BatchListIncomingTypedLinksSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'The reference that identifies the object whose attributes will be listed.',
    ),
  ),
  'FilterAttributeRanges?': type(TypedLinkAttributeRangeListSchema).and(
    type('unknown').describe(
      'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
    ),
  ),
  'FilterTypedLink?': type(TypedLinkSchemaAndFacetNameSchema).and(
    type('unknown').describe(
      'Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe('The maximum number of results to retrieve.'),
  ),
}).describe(
  'Returns a paginated list of all the incoming <a>TypedLinkSpecifier</a> information for an object inside a <a>BatchRead</a> operation. For more information, see <a>ListIncomingTypedLinks</a> and <a>BatchReadRequest$Operations</a>.',
)

export type BatchListIncomingTypedLinksSchema = typeof BatchListIncomingTypedLinksSchema.infer

export const BatchGetLinkAttributesSchema = type({
  TypedLinkSpecifier: type(TypedLinkSpecifierSchema).and(
    type('unknown').describe('Allows a typed link specifier to be accepted as input.'),
  ),
  AttributeNames: type(AttributeNameListSchema).and(
    type('unknown').describe('A list of attribute names whose values will be retrieved.'),
  ),
}).describe(
  'Retrieves attributes that are associated with a typed link inside a <a>BatchRead</a> operation. For more information, see <a>GetLinkAttributes</a> and <a>BatchReadRequest$Operations</a>.',
)

export type BatchGetLinkAttributesSchema = typeof BatchGetLinkAttributesSchema.infer

export const BatchReadOperationSchema = type({
  'ListObjectAttributes?': type(BatchListObjectAttributesSchema).and(
    type('unknown').describe('Lists all attributes that are associated with an object.'),
  ),
  'ListObjectChildren?': type(BatchListObjectChildrenSchema).and(
    type('unknown').describe(
      'Returns a paginated list of child objects that are associated with a given object.',
    ),
  ),
  'ListAttachedIndices?': type(BatchListAttachedIndicesSchema).and(
    type('unknown').describe('Lists indices attached to an object.'),
  ),
  'ListObjectParentPaths?': type(BatchListObjectParentPathsSchema).and(
    type('unknown').describe(
      'Retrieves all available parent paths for any object type such as node, leaf node, policy node, and index node objects. For more information about objects, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directorystructure.html">Directory Structure</a>.',
    ),
  ),
  'GetObjectInformation?': type(BatchGetObjectInformationSchema).and(
    type('unknown').describe('Retrieves metadata about an object.'),
  ),
  'GetObjectAttributes?': type(BatchGetObjectAttributesSchema).and(
    type('unknown').describe(
      'Retrieves attributes within a facet that are associated with an object.',
    ),
  ),
  'ListObjectParents?': type(BatchListObjectParentsSchema).and(
    type('unknown').describe(
      'Lists parent objects that are associated with a given object in pagination fashion.',
    ),
  ),
  'ListObjectPolicies?': type(BatchListObjectPoliciesSchema).and(
    type('unknown').describe('Returns policies attached to an object in pagination fashion.'),
  ),
  'ListPolicyAttachments?': type(BatchListPolicyAttachmentsSchema).and(
    type('unknown').describe(
      'Returns all of the <code>ObjectIdentifiers</code> to which a given policy is attached.',
    ),
  ),
  'LookupPolicy?': type(BatchLookupPolicySchema).and(
    type('unknown').describe(
      'Lists all policies from the root of the <a>Directory</a> to the object specified. If there are no policies present, an empty list is returned. If policies are present, and if some objects don\'t have the policies attached, it returns the <code>ObjectIdentifier</code> for such objects. If policies are present, it returns <code>ObjectIdentifier</code>, <code>policyId</code>, and <code>policyType</code>. Paths that don\'t lead to the root from the target object are ignored. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
    ),
  ),
  'ListIndex?': type(BatchListIndexSchema).and(
    type('unknown').describe('Lists objects attached to the specified index.'),
  ),
  'ListOutgoingTypedLinks?': type(BatchListOutgoingTypedLinksSchema).and(
    type('unknown').describe(
      'Returns a paginated list of all the outgoing <a>TypedLinkSpecifier</a> information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
    ),
  ),
  'ListIncomingTypedLinks?': type(BatchListIncomingTypedLinksSchema).and(
    type('unknown').describe(
      'Returns a paginated list of all the incoming <a>TypedLinkSpecifier</a> information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
    ),
  ),
  'GetLinkAttributes?': type(BatchGetLinkAttributesSchema).and(
    type('unknown').describe('Retrieves attributes that are associated with a typed link.'),
  ),
}).describe('Represents the output of a <code>BatchRead</code> operation.')

export type BatchReadOperationSchema = typeof BatchReadOperationSchema.infer

export const BatchCreateObjectResponseSchema = type({
  'ObjectIdentifier?': type(ObjectIdentifierSchema).and(
    type('unknown').describe('The ID that is associated with the object.'),
  ),
}).describe('Represents the output of a <a>CreateObject</a> response operation.')

export type BatchCreateObjectResponseSchema = typeof BatchCreateObjectResponseSchema.infer

export const BatchAttachObjectResponseSchema = type({
  'attachedObjectIdentifier?': type(ObjectIdentifierSchema).and(
    type('unknown').describe(
      'The <code>ObjectIdentifier</code> of the object that has been attached.',
    ),
  ),
}).describe('Represents the output batch <a>AttachObject</a> response operation.')

export type BatchAttachObjectResponseSchema = typeof BatchAttachObjectResponseSchema.infer

export const BatchDetachObjectResponseSchema = type({
  'detachedObjectIdentifier?': type(ObjectIdentifierSchema).and(
    type('unknown').describe('The <code>ObjectIdentifier</code> of the detached object.'),
  ),
}).describe('Represents the output of a <a>DetachObject</a> response operation.')

export type BatchDetachObjectResponseSchema = typeof BatchDetachObjectResponseSchema.infer

export const BatchUpdateObjectAttributesResponseSchema = type({
  'ObjectIdentifier?': type(ObjectIdentifierSchema).and(
    type('unknown').describe('ID that is associated with the object.'),
  ),
}).describe('Represents the output of a <code>BatchUpdate</code> response operation.')

export type BatchUpdateObjectAttributesResponseSchema =
  typeof BatchUpdateObjectAttributesResponseSchema.infer

export const BatchDeleteObjectResponseSchema = type({}).describe(
  'Represents the output of a <a>DeleteObject</a> response operation.',
)

export type BatchDeleteObjectResponseSchema = typeof BatchDeleteObjectResponseSchema.infer

export const BatchAddFacetToObjectResponseSchema = type({}).describe(
  'The result of a batch add facet to object operation.',
)

export type BatchAddFacetToObjectResponseSchema = typeof BatchAddFacetToObjectResponseSchema.infer

export const BatchRemoveFacetFromObjectResponseSchema = type({}).describe(
  'An empty result that represents success.',
)

export type BatchRemoveFacetFromObjectResponseSchema =
  typeof BatchRemoveFacetFromObjectResponseSchema.infer

export const BatchAttachPolicyResponseSchema = type({}).describe(
  'Represents the output of an <a>AttachPolicy</a> response operation.',
)

export type BatchAttachPolicyResponseSchema = typeof BatchAttachPolicyResponseSchema.infer

export const BatchDetachPolicyResponseSchema = type({}).describe(
  'Represents the output of a <a>DetachPolicy</a> response operation.',
)

export type BatchDetachPolicyResponseSchema = typeof BatchDetachPolicyResponseSchema.infer

export const BatchCreateIndexResponseSchema = type({
  'ObjectIdentifier?': type(ObjectIdentifierSchema).and(
    type('unknown').describe(
      'The <code>ObjectIdentifier</code> of the index created by this operation.',
    ),
  ),
}).describe('Represents the output of a <a>CreateIndex</a> response operation.')

export type BatchCreateIndexResponseSchema = typeof BatchCreateIndexResponseSchema.infer

export const BatchAttachToIndexResponseSchema = type({
  'AttachedObjectIdentifier?': type(ObjectIdentifierSchema).and(
    type('unknown').describe(
      'The <code>ObjectIdentifier</code> of the object that was attached to the index.',
    ),
  ),
}).describe('Represents the output of a <a>AttachToIndex</a> response operation.')

export type BatchAttachToIndexResponseSchema = typeof BatchAttachToIndexResponseSchema.infer

export const BatchDetachFromIndexResponseSchema = type({
  'DetachedObjectIdentifier?': type(ObjectIdentifierSchema).and(
    type('unknown').describe(
      'The <code>ObjectIdentifier</code> of the object that was detached from the index.',
    ),
  ),
}).describe('Represents the output of a <a>DetachFromIndex</a> response operation.')

export type BatchDetachFromIndexResponseSchema = typeof BatchDetachFromIndexResponseSchema.infer

export const BatchAttachTypedLinkResponseSchema = type({
  'TypedLinkSpecifier?': type(TypedLinkSpecifierSchema).and(
    type('unknown').describe('Returns a typed link specifier as output.'),
  ),
}).describe('Represents the output of a <a>AttachTypedLink</a> response operation.')

export type BatchAttachTypedLinkResponseSchema = typeof BatchAttachTypedLinkResponseSchema.infer

export const BatchDetachTypedLinkResponseSchema = type({}).describe(
  'Represents the output of a <a>DetachTypedLink</a> response operation.',
)

export type BatchDetachTypedLinkResponseSchema = typeof BatchDetachTypedLinkResponseSchema.infer

export const BatchUpdateLinkAttributesResponseSchema = type({}).describe(
  'Represents the output of a <a>UpdateLinkAttributes</a> response operation.',
)

export type BatchUpdateLinkAttributesResponseSchema =
  typeof BatchUpdateLinkAttributesResponseSchema.infer

export const BatchWriteOperationResponseSchema = type({
  'CreateObject?': type(BatchCreateObjectResponseSchema).and(
    type('unknown').describe('Creates an object in a <a>Directory</a>.'),
  ),
  'AttachObject?': type(BatchAttachObjectResponseSchema).and(
    type('unknown').describe('Attaches an object to a <a>Directory</a>.'),
  ),
  'DetachObject?': type(BatchDetachObjectResponseSchema).and(
    type('unknown').describe('Detaches an object from a <a>Directory</a>.'),
  ),
  'UpdateObjectAttributes?': type(BatchUpdateObjectAttributesResponseSchema).and(
    type('unknown').describe('Updates a given object’s attributes.'),
  ),
  'DeleteObject?': type(BatchDeleteObjectResponseSchema).and(
    type('unknown').describe('Deletes an object in a <a>Directory</a>.'),
  ),
  'AddFacetToObject?': type(BatchAddFacetToObjectResponseSchema).and(
    type('unknown').describe('The result of an add facet to object batch operation.'),
  ),
  'RemoveFacetFromObject?': type(BatchRemoveFacetFromObjectResponseSchema).and(
    type('unknown').describe('The result of a batch remove facet from object operation.'),
  ),
  'AttachPolicy?': type(BatchAttachPolicyResponseSchema).and(
    type('unknown').describe(
      'Attaches a policy object to a regular object. An object can have a limited number of attached policies.',
    ),
  ),
  'DetachPolicy?': type(BatchDetachPolicyResponseSchema).and(
    type('unknown').describe('Detaches a policy from a <a>Directory</a>.'),
  ),
  'CreateIndex?': type(BatchCreateIndexResponseSchema).and(
    type('unknown').describe(
      'Creates an index object. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/indexing_search.htm">Indexing and search</a> for more information.',
    ),
  ),
  'AttachToIndex?': type(BatchAttachToIndexResponseSchema).and(
    type('unknown').describe('Attaches the specified object to the specified index.'),
  ),
  'DetachFromIndex?': type(BatchDetachFromIndexResponseSchema).and(
    type('unknown').describe('Detaches the specified object from the specified index.'),
  ),
  'AttachTypedLink?': type(BatchAttachTypedLinkResponseSchema).and(
    type('unknown').describe(
      'Attaches a typed link to a specified source and target object. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
    ),
  ),
  'DetachTypedLink?': type(BatchDetachTypedLinkResponseSchema).and(
    type('unknown').describe(
      'Detaches a typed link from a specified source and target object. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
    ),
  ),
  'UpdateLinkAttributes?': type(BatchUpdateLinkAttributesResponseSchema).and(
    type('unknown').describe(
      'Represents the output of a <code>BatchWrite</code> response operation.',
    ),
  ),
}).describe('Represents the output of a <code>BatchWrite</code> response operation.')

export type BatchWriteOperationResponseSchema = typeof BatchWriteOperationResponseSchema.infer

export const BatchWriteOperationResponseListSchema = type(BatchWriteOperationResponseSchema).array()

export type BatchWriteOperationResponseListSchema =
  typeof BatchWriteOperationResponseListSchema.infer

export const BatchWriteResponseSchema = type({
  'Responses?': type(BatchWriteOperationResponseListSchema).and(
    type('unknown').describe('A list of all the responses for each batch write.'),
  ),
})

export type BatchWriteResponseSchema = typeof BatchWriteResponseSchema.infer

export const BatchReferenceNameSchema = type('string')

export type BatchReferenceNameSchema = typeof BatchReferenceNameSchema.infer

export const BatchCreateObjectSchema = type({
  SchemaFacet: type(SchemaFacetListSchema).and(
    type('unknown').describe(
      'A list of <code>FacetArns</code> that will be associated with the object. For more information, see <a>arns</a>.',
    ),
  ),
  ObjectAttributeList: type(AttributeKeyAndValueListSchema).and(
    type('unknown').describe(
      'An attribute map, which contains an attribute ARN as the key and attribute value as the map value.',
    ),
  ),
  'ParentReference?': type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'If specified, the parent reference to which this object will be attached.',
    ),
  ),
  'LinkName?': type(LinkNameSchema).and(type('unknown').describe('The name of the link.')),
  'BatchReferenceName?': type(BatchReferenceNameSchema).and(
    type('unknown').describe(
      'The batch reference name. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/transaction_support.html">Transaction Support</a> for more information.',
    ),
  ),
}).describe('Represents the output of a <a>CreateObject</a> operation.')

export type BatchCreateObjectSchema = typeof BatchCreateObjectSchema.infer

export const BatchAttachObjectSchema = type({
  ParentReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('The parent object reference.'),
  ),
  ChildReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('The child object reference that is to be attached to the object.'),
  ),
  LinkName: type(LinkNameSchema).and(type('unknown').describe('The name of the link.')),
}).describe('Represents the output of an <a>AttachObject</a> operation.')

export type BatchAttachObjectSchema = typeof BatchAttachObjectSchema.infer

export const BatchDetachObjectSchema = type({
  ParentReference: type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'Parent reference from which the object with the specified link name is detached.',
    ),
  ),
  LinkName: type(LinkNameSchema).and(type('unknown').describe('The name of the link.')),
  'BatchReferenceName?': type(BatchReferenceNameSchema).and(
    type('unknown').describe(
      'The batch reference name. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/transaction_support.html">Transaction Support</a> for more information.',
    ),
  ),
}).describe('Represents the output of a <a>DetachObject</a> operation.')

export type BatchDetachObjectSchema = typeof BatchDetachObjectSchema.infer

export const UpdateActionTypeSchema = type("'CREATE_OR_UPDATE' | 'DELETE'")

export type UpdateActionTypeSchema = typeof UpdateActionTypeSchema.infer

export const ObjectAttributeActionSchema = type({
  'ObjectAttributeActionType?': type(UpdateActionTypeSchema).and(
    type('unknown').describe(
      'A type that can be either <code>Update</code> or <code>Delete</code>.',
    ),
  ),
  'ObjectAttributeUpdateValue?': type(TypedAttributeValueSchema).and(
    type('unknown').describe('The value that you want to update to.'),
  ),
}).describe('The action to take on the object attribute.')

export type ObjectAttributeActionSchema = typeof ObjectAttributeActionSchema.infer

export const ObjectAttributeUpdateSchema = type({
  'ObjectAttributeKey?': type(AttributeKeySchema).and(
    type('unknown').describe('The key of the attribute being updated.'),
  ),
  'ObjectAttributeAction?': type(ObjectAttributeActionSchema).and(
    type('unknown').describe('The action to perform as part of the attribute update.'),
  ),
}).describe('Structure that contains attribute update information.')

export type ObjectAttributeUpdateSchema = typeof ObjectAttributeUpdateSchema.infer

export const ObjectAttributeUpdateListSchema = type(ObjectAttributeUpdateSchema).array()

export type ObjectAttributeUpdateListSchema = typeof ObjectAttributeUpdateListSchema.infer

export const BatchUpdateObjectAttributesSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('Reference that identifies the object.'),
  ),
  AttributeUpdates: type(ObjectAttributeUpdateListSchema).and(
    type('unknown').describe('Attributes update structure.'),
  ),
}).describe('Represents the output of a <code>BatchUpdate</code> operation. ')

export type BatchUpdateObjectAttributesSchema = typeof BatchUpdateObjectAttributesSchema.infer

export const BatchDeleteObjectSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('The reference that identifies the object.'),
  ),
}).describe('Represents the output of a <a>DeleteObject</a> operation.')

export type BatchDeleteObjectSchema = typeof BatchDeleteObjectSchema.infer

export const BatchAddFacetToObjectSchema = type({
  SchemaFacet: type(SchemaFacetSchema).and(
    type('unknown').describe('Represents the facet being added to the object.'),
  ),
  ObjectAttributeList: type(AttributeKeyAndValueListSchema).and(
    type('unknown').describe('The attributes to set on the object.'),
  ),
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('A reference to the object being mutated.'),
  ),
}).describe('Represents the output of a batch add facet to object operation.')

export type BatchAddFacetToObjectSchema = typeof BatchAddFacetToObjectSchema.infer

export const BatchRemoveFacetFromObjectSchema = type({
  SchemaFacet: type(SchemaFacetSchema).and(
    type('unknown').describe('The facet to remove from the object.'),
  ),
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('A reference to the object whose facet will be removed.'),
  ),
}).describe('A batch operation to remove a facet from an object.')

export type BatchRemoveFacetFromObjectSchema = typeof BatchRemoveFacetFromObjectSchema.infer

export const BatchAttachPolicySchema = type({
  PolicyReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('The reference that is associated with the policy object.'),
  ),
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'The reference that identifies the object to which the policy will be attached.',
    ),
  ),
}).describe(
  'Attaches a policy object to a regular object inside a <a>BatchRead</a> operation. For more information, see <a>AttachPolicy</a> and <a>BatchReadRequest$Operations</a>.',
)

export type BatchAttachPolicySchema = typeof BatchAttachPolicySchema.infer

export const BatchDetachPolicySchema = type({
  PolicyReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('Reference that identifies the policy object.'),
  ),
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'Reference that identifies the object whose policy object will be detached.',
    ),
  ),
}).describe(
  'Detaches the specified policy from the specified directory inside a <a>BatchWrite</a> operation. For more information, see <a>DetachPolicy</a> and <a>BatchWriteRequest$Operations</a>.',
)

export type BatchDetachPolicySchema = typeof BatchDetachPolicySchema.infer

export const AttributeKeyListSchema = type(AttributeKeySchema).array()

export type AttributeKeyListSchema = typeof AttributeKeyListSchema.infer

export const BoolSchema = type('boolean')

export type BoolSchema = typeof BoolSchema.infer

export const BatchCreateIndexSchema = type({
  OrderedIndexedAttributeList: type(AttributeKeyListSchema).and(
    type('unknown').describe(
      'Specifies the attributes that should be indexed on. Currently only a single attribute is supported.',
    ),
  ),
  IsUnique: type(BoolSchema).and(
    type('unknown').describe(
      'Indicates whether the attribute that is being indexed has unique values or not.',
    ),
  ),
  'ParentReference?': type(ObjectReferenceSchema).and(
    type('unknown').describe('A reference to the parent object that contains the index object.'),
  ),
  'LinkName?': type(LinkNameSchema).and(
    type('unknown').describe(
      'The name of the link between the parent object and the index object.',
    ),
  ),
  'BatchReferenceName?': type(BatchReferenceNameSchema).and(
    type('unknown').describe(
      'The batch reference name. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/transaction_support.html">Transaction Support</a> for more information.',
    ),
  ),
}).describe(
  'Creates an index object inside of a <a>BatchRead</a> operation. For more information, see <a>CreateIndex</a> and <a>BatchReadRequest$Operations</a>.',
)

export type BatchCreateIndexSchema = typeof BatchCreateIndexSchema.infer

export const BatchAttachToIndexSchema = type({
  IndexReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('A reference to the index that you are attaching the object to.'),
  ),
  TargetReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('A reference to the object that you are attaching to the index.'),
  ),
}).describe(
  'Attaches the specified object to the specified index inside a <a>BatchRead</a> operation. For more information, see <a>AttachToIndex</a> and <a>BatchReadRequest$Operations</a>.',
)

export type BatchAttachToIndexSchema = typeof BatchAttachToIndexSchema.infer

export const BatchDetachFromIndexSchema = type({
  IndexReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('A reference to the index object.'),
  ),
  TargetReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('A reference to the object being detached from the index.'),
  ),
}).describe(
  'Detaches the specified object from the specified index inside a <a>BatchRead</a> operation. For more information, see <a>DetachFromIndex</a> and <a>BatchReadRequest$Operations</a>.',
)

export type BatchDetachFromIndexSchema = typeof BatchDetachFromIndexSchema.infer

export const BatchAttachTypedLinkSchema = type({
  SourceObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('Identifies the source object that the typed link will attach to.'),
  ),
  TargetObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('Identifies the target object that the typed link will attach to.'),
  ),
  TypedLinkFacet: type(TypedLinkSchemaAndFacetNameSchema).and(
    type('unknown').describe(
      'Identifies the typed link facet that is associated with the typed link.',
    ),
  ),
  Attributes: type(AttributeNameAndValueListSchema).and(
    type('unknown').describe('A set of attributes that are associated with the typed link.'),
  ),
}).describe(
  'Attaches a typed link to a specified source and target object inside a <a>BatchRead</a> operation. For more information, see <a>AttachTypedLink</a> and <a>BatchReadRequest$Operations</a>.',
)

export type BatchAttachTypedLinkSchema = typeof BatchAttachTypedLinkSchema.infer

export const BatchDetachTypedLinkSchema = type({
  TypedLinkSpecifier: type(TypedLinkSpecifierSchema).and(
    type('unknown').describe('Used to accept a typed link specifier as input.'),
  ),
}).describe(
  'Detaches a typed link from a specified source and target object inside a <a>BatchRead</a> operation. For more information, see <a>DetachTypedLink</a> and <a>BatchReadRequest$Operations</a>.',
)

export type BatchDetachTypedLinkSchema = typeof BatchDetachTypedLinkSchema.infer

export const LinkAttributeActionSchema = type({
  'AttributeActionType?': type(UpdateActionTypeSchema).and(
    type('unknown').describe(
      'A type that can be either <code>UPDATE_OR_CREATE</code> or <code>DELETE</code>.',
    ),
  ),
  'AttributeUpdateValue?': type(TypedAttributeValueSchema).and(
    type('unknown').describe('The value that you want to update to.'),
  ),
}).describe(
  'The action to take on a typed link attribute value. Updates are only supported for attributes which don’t contribute to link identity.',
)

export type LinkAttributeActionSchema = typeof LinkAttributeActionSchema.infer

export const LinkAttributeUpdateSchema = type({
  'AttributeKey?': type(AttributeKeySchema).and(
    type('unknown').describe('The key of the attribute being updated.'),
  ),
  'AttributeAction?': type(LinkAttributeActionSchema).and(
    type('unknown').describe('The action to perform as part of the attribute update.'),
  ),
}).describe('Structure that contains attribute update information.')

export type LinkAttributeUpdateSchema = typeof LinkAttributeUpdateSchema.infer

export const LinkAttributeUpdateListSchema = type(LinkAttributeUpdateSchema).array()

export type LinkAttributeUpdateListSchema = typeof LinkAttributeUpdateListSchema.infer

export const BatchUpdateLinkAttributesSchema = type({
  TypedLinkSpecifier: type(TypedLinkSpecifierSchema).and(
    type('unknown').describe('Allows a typed link specifier to be accepted as input.'),
  ),
  AttributeUpdates: type(LinkAttributeUpdateListSchema).and(
    type('unknown').describe('The attributes update structure.'),
  ),
}).describe(
  'Updates a given typed link’s attributes inside a <a>BatchRead</a> operation. Attributes to be updated must not contribute to the typed link’s identity, as defined by its <code>IdentityAttributeOrder</code>. For more information, see <a>UpdateLinkAttributes</a> and <a>BatchReadRequest$Operations</a>.',
)

export type BatchUpdateLinkAttributesSchema = typeof BatchUpdateLinkAttributesSchema.infer

export const BatchWriteOperationSchema = type({
  'CreateObject?': type(BatchCreateObjectSchema).and(
    type('unknown').describe('Creates an object.'),
  ),
  'AttachObject?': type(BatchAttachObjectSchema).and(
    type('unknown').describe('Attaches an object to a <a>Directory</a>.'),
  ),
  'DetachObject?': type(BatchDetachObjectSchema).and(
    type('unknown').describe('Detaches an object from a <a>Directory</a>.'),
  ),
  'UpdateObjectAttributes?': type(BatchUpdateObjectAttributesSchema).and(
    type('unknown').describe("Updates a given object's attributes."),
  ),
  'DeleteObject?': type(BatchDeleteObjectSchema).and(
    type('unknown').describe('Deletes an object in a <a>Directory</a>.'),
  ),
  'AddFacetToObject?': type(BatchAddFacetToObjectSchema).and(
    type('unknown').describe('A batch operation that adds a facet to an object.'),
  ),
  'RemoveFacetFromObject?': type(BatchRemoveFacetFromObjectSchema).and(
    type('unknown').describe('A batch operation that removes a facet from an object.'),
  ),
  'AttachPolicy?': type(BatchAttachPolicySchema).and(
    type('unknown').describe(
      'Attaches a policy object to a regular object. An object can have a limited number of attached policies.',
    ),
  ),
  'DetachPolicy?': type(BatchDetachPolicySchema).and(
    type('unknown').describe('Detaches a policy from a <a>Directory</a>.'),
  ),
  'CreateIndex?': type(BatchCreateIndexSchema).and(
    type('unknown').describe(
      'Creates an index object. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/indexing_search.htm">Indexing and search</a> for more information.',
    ),
  ),
  'AttachToIndex?': type(BatchAttachToIndexSchema).and(
    type('unknown').describe('Attaches the specified object to the specified index.'),
  ),
  'DetachFromIndex?': type(BatchDetachFromIndexSchema).and(
    type('unknown').describe('Detaches the specified object from the specified index.'),
  ),
  'AttachTypedLink?': type(BatchAttachTypedLinkSchema).and(
    type('unknown').describe(
      'Attaches a typed link to a specified source and target object. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
    ),
  ),
  'DetachTypedLink?': type(BatchDetachTypedLinkSchema).and(
    type('unknown').describe(
      'Detaches a typed link from a specified source and target object. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
    ),
  ),
  'UpdateLinkAttributes?': type(BatchUpdateLinkAttributesSchema).and(
    type('unknown').describe("Updates a given object's attributes."),
  ),
}).describe('Represents the output of a <code>BatchWrite</code> operation. ')

export type BatchWriteOperationSchema = typeof BatchWriteOperationSchema.infer

export const BatchWriteExceptionSchema = type('unknown')

export type BatchWriteExceptionSchema = typeof BatchWriteExceptionSchema.infer

export const DirectoryArnSchema = type('string')

export type DirectoryArnSchema = typeof DirectoryArnSchema.infer

export const DirectoryNameSchema = type('string')
  .and(/^[a-zA-Z0-9._-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type DirectoryNameSchema = typeof DirectoryNameSchema.infer

export const CreateDirectoryResponseSchema = type({
  DirectoryArn: type(DirectoryArnSchema).and(
    type('unknown').describe(
      'The ARN that is associated with the <a>Directory</a>. For more information, see <a>arns</a>.',
    ),
  ),
  Name: type(DirectoryNameSchema).and(
    type('unknown').describe('The name of the <a>Directory</a>.'),
  ),
  ObjectIdentifier: type(ObjectIdentifierSchema).and(
    type('unknown').describe('The root object node of the created directory.'),
  ),
  AppliedSchemaArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the published schema in the <a>Directory</a>. Once a published schema is copied into the directory, it has its own ARN, which is referred to applied schema ARN. For more information, see <a>arns</a>.',
    ),
  ),
})

export type CreateDirectoryResponseSchema = typeof CreateDirectoryResponseSchema.infer

export const DirectoryAlreadyExistsExceptionSchema = type('unknown')

export type DirectoryAlreadyExistsExceptionSchema =
  typeof DirectoryAlreadyExistsExceptionSchema.infer

export const CreateFacetResponseSchema = type({})

export type CreateFacetResponseSchema = typeof CreateFacetResponseSchema.infer

export const FacetAttributeTypeSchema = type(
  "'STRING' | 'BINARY' | 'BOOLEAN' | 'NUMBER' | 'DATETIME' | 'VARIANT'",
)

export type FacetAttributeTypeSchema = typeof FacetAttributeTypeSchema.infer

export const RuleTypeSchema = type(
  "'BINARY_LENGTH' | 'NUMBER_COMPARISON' | 'STRING_FROM_SET' | 'STRING_LENGTH'",
)

export type RuleTypeSchema = typeof RuleTypeSchema.infer

export const RuleParameterValueSchema = type('string')

export type RuleParameterValueSchema = typeof RuleParameterValueSchema.infer

export const RuleParameterMapSchema = type({ '[string]': RuleParameterValueSchema })

export type RuleParameterMapSchema = typeof RuleParameterMapSchema.infer

export const RuleSchema = type({
  'Type?': type(RuleTypeSchema).and(
    type('unknown').describe('The type of attribute validation rule.'),
  ),
  'Parameters?': type(RuleParameterMapSchema).and(
    type('unknown').describe(
      'The minimum and maximum parameters that are associated with the rule.',
    ),
  ),
}).describe(
  'Contains an Amazon Resource Name (ARN) and parameters that are associated with the rule.',
)

export type RuleSchema = typeof RuleSchema.infer

export const RuleMapSchema = type({ '[string]': RuleSchema })

export type RuleMapSchema = typeof RuleMapSchema.infer

export const FacetAttributeDefinitionSchema = type({
  Type: type(FacetAttributeTypeSchema).and(type('unknown').describe('The type of the attribute.')),
  'DefaultValue?': type(TypedAttributeValueSchema).and(
    type('unknown').describe('The default value of the attribute (if configured).'),
  ),
  'IsImmutable?': type(BoolSchema).and(
    type('unknown').describe('Whether the attribute is mutable or not.'),
  ),
  'Rules?': type(RuleMapSchema).and(
    type('unknown').describe('Validation rules attached to the attribute definition.'),
  ),
}).describe(
  'A facet attribute definition. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_attributereferences.html">Attribute References</a> for more information.',
)

export type FacetAttributeDefinitionSchema = typeof FacetAttributeDefinitionSchema.infer

export const FacetAttributeReferenceSchema = type({
  TargetFacetName: type(FacetNameSchema).and(
    type('unknown').describe(
      'The target facet name that is associated with the facet reference. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_attributereferences.html">Attribute References</a> for more information.',
    ),
  ),
  TargetAttributeName: type(AttributeNameSchema).and(
    type('unknown').describe(
      'The target attribute name that is associated with the facet reference. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_attributereferences.html">Attribute References</a> for more information.',
    ),
  ),
}).describe(
  'The facet attribute reference that specifies the attribute definition that contains the attribute facet name and attribute name.',
)

export type FacetAttributeReferenceSchema = typeof FacetAttributeReferenceSchema.infer

export const RequiredAttributeBehaviorSchema = type("'REQUIRED_ALWAYS' | 'NOT_REQUIRED'")

export type RequiredAttributeBehaviorSchema = typeof RequiredAttributeBehaviorSchema.infer

export const FacetAttributeSchema = type({
  Name: type(AttributeNameSchema).and(type('unknown').describe('The name of the facet attribute.')),
  'AttributeDefinition?': type(FacetAttributeDefinitionSchema).and(
    type('unknown').describe(
      'A facet attribute consists of either a definition or a reference. This structure contains the attribute definition. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_attributereferences.html">Attribute References</a> for more information.',
    ),
  ),
  'AttributeReference?': type(FacetAttributeReferenceSchema).and(
    type('unknown').describe(
      'An attribute reference that is associated with the attribute. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_attributereferences.html">Attribute References</a> for more information.',
    ),
  ),
  'RequiredBehavior?': type(RequiredAttributeBehaviorSchema).and(
    type('unknown').describe('The required behavior of the <code>FacetAttribute</code>.'),
  ),
}).describe('An attribute that is associated with the <a>Facet</a>.')

export type FacetAttributeSchema = typeof FacetAttributeSchema.infer

export const FacetAlreadyExistsExceptionSchema = type('unknown')

export type FacetAlreadyExistsExceptionSchema = typeof FacetAlreadyExistsExceptionSchema.infer

export const InvalidRuleExceptionSchema = type('unknown')

export type InvalidRuleExceptionSchema = typeof InvalidRuleExceptionSchema.infer

export const CreateIndexResponseSchema = type({
  'ObjectIdentifier?': type(ObjectIdentifierSchema).and(
    type('unknown').describe(
      'The <code>ObjectIdentifier</code> of the index created by this operation.',
    ),
  ),
})

export type CreateIndexResponseSchema = typeof CreateIndexResponseSchema.infer

export const UnsupportedIndexTypeExceptionSchema = type('unknown')

export type UnsupportedIndexTypeExceptionSchema = typeof UnsupportedIndexTypeExceptionSchema.infer

export const CreateObjectResponseSchema = type({
  'ObjectIdentifier?': type(ObjectIdentifierSchema).and(
    type('unknown').describe('The identifier that is associated with the object.'),
  ),
})

export type CreateObjectResponseSchema = typeof CreateObjectResponseSchema.infer

export const CreateSchemaResponseSchema = type({
  'SchemaArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
    ),
  ),
})

export type CreateSchemaResponseSchema = typeof CreateSchemaResponseSchema.infer

export const CreateTypedLinkFacetResponseSchema = type({})

export type CreateTypedLinkFacetResponseSchema = typeof CreateTypedLinkFacetResponseSchema.infer

export const TypedLinkAttributeDefinitionSchema = type({
  Name: type(AttributeNameSchema).and(
    type('unknown').describe('The unique name of the typed link attribute.'),
  ),
  Type: type(FacetAttributeTypeSchema).and(type('unknown').describe('The type of the attribute.')),
  'DefaultValue?': type(TypedAttributeValueSchema).and(
    type('unknown').describe('The default value of the attribute (if configured).'),
  ),
  'IsImmutable?': type(BoolSchema).and(
    type('unknown').describe('Whether the attribute is mutable or not.'),
  ),
  'Rules?': type(RuleMapSchema).and(
    type('unknown').describe('Validation rules that are attached to the attribute definition.'),
  ),
  RequiredBehavior: type(RequiredAttributeBehaviorSchema).and(
    type('unknown').describe(
      'The required behavior of the <code>TypedLinkAttributeDefinition</code>.',
    ),
  ),
}).describe('A typed link attribute definition.')

export type TypedLinkAttributeDefinitionSchema = typeof TypedLinkAttributeDefinitionSchema.infer

export const TypedLinkAttributeDefinitionListSchema = type(
  TypedLinkAttributeDefinitionSchema,
).array()

export type TypedLinkAttributeDefinitionListSchema =
  typeof TypedLinkAttributeDefinitionListSchema.infer

export const DeleteDirectoryResponseSchema = type({
  DirectoryArn: type(ArnSchema).and(type('unknown').describe('The ARN of the deleted directory.')),
})

export type DeleteDirectoryResponseSchema = typeof DeleteDirectoryResponseSchema.infer

export const DirectoryNotDisabledExceptionSchema = type('unknown')

export type DirectoryNotDisabledExceptionSchema = typeof DirectoryNotDisabledExceptionSchema.infer

export const DirectoryDeletedExceptionSchema = type('unknown')

export type DirectoryDeletedExceptionSchema = typeof DirectoryDeletedExceptionSchema.infer

export const DeleteFacetResponseSchema = type({})

export type DeleteFacetResponseSchema = typeof DeleteFacetResponseSchema.infer

export const FacetNotFoundExceptionSchema = type('unknown')

export type FacetNotFoundExceptionSchema = typeof FacetNotFoundExceptionSchema.infer

export const FacetInUseExceptionSchema = type('unknown')

export type FacetInUseExceptionSchema = typeof FacetInUseExceptionSchema.infer

export const DeleteObjectResponseSchema = type({})

export type DeleteObjectResponseSchema = typeof DeleteObjectResponseSchema.infer

export const ObjectNotDetachedExceptionSchema = type('unknown')

export type ObjectNotDetachedExceptionSchema = typeof ObjectNotDetachedExceptionSchema.infer

export const DeleteSchemaResponseSchema = type({
  'SchemaArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The input ARN that is returned as part of the response. For more information, see <a>arns</a>.',
    ),
  ),
})

export type DeleteSchemaResponseSchema = typeof DeleteSchemaResponseSchema.infer

export const StillContainsLinksExceptionSchema = type('unknown')

export type StillContainsLinksExceptionSchema = typeof StillContainsLinksExceptionSchema.infer

export const DeleteTypedLinkFacetResponseSchema = type({})

export type DeleteTypedLinkFacetResponseSchema = typeof DeleteTypedLinkFacetResponseSchema.infer

export const DetachFromIndexResponseSchema = type({
  'DetachedObjectIdentifier?': type(ObjectIdentifierSchema).and(
    type('unknown').describe(
      'The <code>ObjectIdentifier</code> of the object that was detached from the index.',
    ),
  ),
})

export type DetachFromIndexResponseSchema = typeof DetachFromIndexResponseSchema.infer

export const ObjectAlreadyDetachedExceptionSchema = type('unknown')

export type ObjectAlreadyDetachedExceptionSchema = typeof ObjectAlreadyDetachedExceptionSchema.infer

export const DetachObjectResponseSchema = type({
  'DetachedObjectIdentifier?': type(ObjectIdentifierSchema).and(
    type('unknown').describe(
      'The <code>ObjectIdentifier</code> that was detached from the object.',
    ),
  ),
})

export type DetachObjectResponseSchema = typeof DetachObjectResponseSchema.infer

export const NotNodeExceptionSchema = type('unknown')

export type NotNodeExceptionSchema = typeof NotNodeExceptionSchema.infer

export const DetachPolicyResponseSchema = type({})

export type DetachPolicyResponseSchema = typeof DetachPolicyResponseSchema.infer

export const DisableDirectoryResponseSchema = type({
  DirectoryArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the directory that has been disabled.'),
  ),
})

export type DisableDirectoryResponseSchema = typeof DisableDirectoryResponseSchema.infer

export const EnableDirectoryResponseSchema = type({
  DirectoryArn: type(ArnSchema).and(type('unknown').describe('The ARN of the enabled directory.')),
})

export type EnableDirectoryResponseSchema = typeof EnableDirectoryResponseSchema.infer

export const GetAppliedSchemaVersionResponseSchema = type({
  'AppliedSchemaArn?': type(ArnSchema).and(
    type('unknown').describe(
      'Current applied schema ARN, including the minor version in use if one was provided.',
    ),
  ),
})

export type GetAppliedSchemaVersionResponseSchema =
  typeof GetAppliedSchemaVersionResponseSchema.infer

export const DirectoryStateSchema = type("'ENABLED' | 'DISABLED' | 'DELETED'")

export type DirectoryStateSchema = typeof DirectoryStateSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateSchema = typeof DateSchema.infer

export const DirectorySchema = type({
  'Name?': type(DirectoryNameSchema).and(type('unknown').describe('The name of the directory.')),
  'DirectoryArn?': type(DirectoryArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that is associated with the directory. For more information, see <a>arns</a>.',
    ),
  ),
  'State?': type(DirectoryStateSchema).and(
    type('unknown').describe(
      'The state of the directory. Can be either <code>Enabled</code>, <code>Disabled</code>, or <code>Deleted</code>.',
    ),
  ),
  'CreationDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time when the directory was created.'),
  ),
}).describe('Directory structure that includes the directory name and directory ARN.')

export type DirectorySchema = typeof DirectorySchema.infer

export const GetDirectoryResponseSchema = type({
  Directory: type(DirectorySchema).and(type('unknown').describe('Metadata about the directory.')),
})

export type GetDirectoryResponseSchema = typeof GetDirectoryResponseSchema.infer

export const ObjectTypeSchema = type("'NODE' | 'LEAF_NODE' | 'POLICY' | 'INDEX'")

export type ObjectTypeSchema = typeof ObjectTypeSchema.infer

export const FacetStyleSchema = type("'STATIC' | 'DYNAMIC'")

export type FacetStyleSchema = typeof FacetStyleSchema.infer

export const FacetSchema = type({
  'Name?': type(FacetNameSchema).and(type('unknown').describe('The name of the <a>Facet</a>.')),
  'ObjectType?': type(ObjectTypeSchema).and(
    type('unknown').describe(
      'The object type that is associated with the facet. See <a>CreateFacetRequest$ObjectType</a> for more details.',
    ),
  ),
  'FacetStyle?': type(FacetStyleSchema).and(
    type('unknown').describe(
      'There are two different styles that you can define on any given facet, <code>Static</code> and <code>Dynamic</code>. For static facets, all attributes must be defined in the schema. For dynamic facets, attributes can be defined during data plane operations.',
    ),
  ),
}).describe(
  'A structure that contains <code>Name</code>, <code>ARN</code>, <code>Attributes</code>, <code> <a>Rule</a>s</code>, and <code>ObjectTypes</code>. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_whatarefacets.html">Facets</a> for more information.',
)

export type FacetSchema = typeof FacetSchema.infer

export const GetFacetResponseSchema = type({
  'Facet?': type(FacetSchema).and(
    type('unknown').describe('The <a>Facet</a> structure that is associated with the facet.'),
  ),
})

export type GetFacetResponseSchema = typeof GetFacetResponseSchema.infer

export const GetLinkAttributesResponseSchema = type({
  'Attributes?': type(AttributeKeyAndValueListSchema).and(
    type('unknown').describe('The attributes that are associated with the typed link.'),
  ),
})

export type GetLinkAttributesResponseSchema = typeof GetLinkAttributesResponseSchema.infer

export const GetObjectAttributesResponseSchema = type({
  'Attributes?': type(AttributeKeyAndValueListSchema).and(
    type('unknown').describe('The attributes that are associated with the object.'),
  ),
})

export type GetObjectAttributesResponseSchema = typeof GetObjectAttributesResponseSchema.infer

export const GetObjectInformationResponseSchema = type({
  'SchemaFacets?': type(SchemaFacetListSchema).and(
    type('unknown').describe(
      'The facets attached to the specified object. Although the response does not include minor version information, the most recently applied minor version of each Facet is in effect. See <a>GetAppliedSchemaVersion</a> for details.',
    ),
  ),
  'ObjectIdentifier?': type(ObjectIdentifierSchema).and(
    type('unknown').describe('The <code>ObjectIdentifier</code> of the specified object.'),
  ),
})

export type GetObjectInformationResponseSchema = typeof GetObjectInformationResponseSchema.infer

export const SchemaNameSchema = type('string')
  .and(/^[a-zA-Z0-9._-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type SchemaNameSchema = typeof SchemaNameSchema.infer

export const SchemaJsonDocumentSchema = type('string')

export type SchemaJsonDocumentSchema = typeof SchemaJsonDocumentSchema.infer

export const GetSchemaAsJsonResponseSchema = type({
  'Name?': type(SchemaNameSchema).and(
    type('unknown').describe('The name of the retrieved schema.'),
  ),
  'Document?': type(SchemaJsonDocumentSchema).and(
    type('unknown').describe('The JSON representation of the schema document.'),
  ),
})

export type GetSchemaAsJsonResponseSchema = typeof GetSchemaAsJsonResponseSchema.infer

export const GetTypedLinkFacetInformationResponseSchema = type({
  'IdentityAttributeOrder?': type(AttributeNameListSchema).and(
    type('unknown').describe(
      'The order of identity attributes for the facet, from most significant to least significant. The ability to filter typed links considers the order that the attributes are defined on the typed link facet. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range. Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls. For more information about identity attributes, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
    ),
  ),
})

export type GetTypedLinkFacetInformationResponseSchema =
  typeof GetTypedLinkFacetInformationResponseSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenExceptionSchema = typeof InvalidNextTokenExceptionSchema.infer

export const ArnsSchema = type(ArnSchema).array()

export type ArnsSchema = typeof ArnsSchema.infer

export const ListAppliedSchemaArnsResponseSchema = type({
  'SchemaArns?': type(ArnsSchema).and(
    type('unknown').describe('The ARNs of schemas that are applied to the directory.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
})

export type ListAppliedSchemaArnsResponseSchema = typeof ListAppliedSchemaArnsResponseSchema.infer

export const ListAttachedIndicesResponseSchema = type({
  'IndexAttachments?': type(IndexAttachmentListSchema).and(
    type('unknown').describe('The indices attached to the specified object.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
})

export type ListAttachedIndicesResponseSchema = typeof ListAttachedIndicesResponseSchema.infer

export const ListDevelopmentSchemaArnsResponseSchema = type({
  'SchemaArns?': type(ArnsSchema).and(
    type('unknown').describe('The ARNs of retrieved development schemas.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
})

export type ListDevelopmentSchemaArnsResponseSchema =
  typeof ListDevelopmentSchemaArnsResponseSchema.infer

export const DirectoryListSchema = type(DirectorySchema).array()

export type DirectoryListSchema = typeof DirectoryListSchema.infer

export const ListDirectoriesResponseSchema = type({
  Directories: type(DirectoryListSchema).and(
    type('unknown').describe(
      'Lists all directories that are associated with your account in pagination fashion.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
})

export type ListDirectoriesResponseSchema = typeof ListDirectoriesResponseSchema.infer

export const FacetAttributeListSchema = type(FacetAttributeSchema).array()

export type FacetAttributeListSchema = typeof FacetAttributeListSchema.infer

export const ListFacetAttributesResponseSchema = type({
  'Attributes?': type(FacetAttributeListSchema).and(
    type('unknown').describe('The attributes attached to the facet.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
})

export type ListFacetAttributesResponseSchema = typeof ListFacetAttributesResponseSchema.infer

export const FacetNameListSchema = type(FacetNameSchema).array()

export type FacetNameListSchema = typeof FacetNameListSchema.infer

export const ListFacetNamesResponseSchema = type({
  'FacetNames?': type(FacetNameListSchema).and(
    type('unknown').describe('The names of facets that exist within the schema.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
})

export type ListFacetNamesResponseSchema = typeof ListFacetNamesResponseSchema.infer

export const ListIncomingTypedLinksResponseSchema = type({
  'LinkSpecifiers?': type(TypedLinkSpecifierListSchema).and(
    type('unknown').describe('Returns one or more typed link specifiers as output.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
})

export type ListIncomingTypedLinksResponseSchema = typeof ListIncomingTypedLinksResponseSchema.infer

export const ListIndexResponseSchema = type({
  'IndexAttachments?': type(IndexAttachmentListSchema).and(
    type('unknown').describe('The objects and indexed values attached to the index.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
})

export type ListIndexResponseSchema = typeof ListIndexResponseSchema.infer

export const ListManagedSchemaArnsResponseSchema = type({
  'SchemaArns?': type(ArnsSchema).and(
    type('unknown').describe('The ARNs for all AWS managed schemas.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
})

export type ListManagedSchemaArnsResponseSchema = typeof ListManagedSchemaArnsResponseSchema.infer

export const ListObjectAttributesResponseSchema = type({
  'Attributes?': type(AttributeKeyAndValueListSchema).and(
    type('unknown').describe(
      'Attributes map that is associated with the object. <code>AttributeArn</code> is the key, and attribute value is the value.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
})

export type ListObjectAttributesResponseSchema = typeof ListObjectAttributesResponseSchema.infer

export const ListObjectChildrenResponseSchema = type({
  'Children?': type(LinkNameToObjectIdentifierMapSchema).and(
    type('unknown').describe(
      'Children structure, which is a map with key as the <code>LinkName</code> and <code>ObjectIdentifier</code> as the value.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
})

export type ListObjectChildrenResponseSchema = typeof ListObjectChildrenResponseSchema.infer

export const ListObjectParentPathsResponseSchema = type({
  'PathToObjectIdentifiersList?': type(PathToObjectIdentifiersListSchema).and(
    type('unknown').describe(
      'Returns the path to the <code>ObjectIdentifiers</code> that are associated with the directory.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
})

export type ListObjectParentPathsResponseSchema = typeof ListObjectParentPathsResponseSchema.infer

export const ObjectIdentifierToLinkNameMapSchema = type({ '[string]': LinkNameSchema })

export type ObjectIdentifierToLinkNameMapSchema = typeof ObjectIdentifierToLinkNameMapSchema.infer

export const ListObjectParentsResponseSchema = type({
  'Parents?': type(ObjectIdentifierToLinkNameMapSchema).and(
    type('unknown').describe(
      'The parent structure, which is a map with key as the <code>ObjectIdentifier</code> and LinkName as the value.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'ParentLinks?': type(ObjectIdentifierAndLinkNameListSchema).and(
    type('unknown').describe('Returns a list of parent reference and LinkName Tuples.'),
  ),
})

export type ListObjectParentsResponseSchema = typeof ListObjectParentsResponseSchema.infer

export const CannotListParentOfRootExceptionSchema = type('unknown')

export type CannotListParentOfRootExceptionSchema =
  typeof CannotListParentOfRootExceptionSchema.infer

export const ListObjectPoliciesResponseSchema = type({
  'AttachedPolicyIds?': type(ObjectIdentifierListSchema).and(
    type('unknown').describe(
      'A list of policy <code>ObjectIdentifiers</code>, that are attached to the object.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
})

export type ListObjectPoliciesResponseSchema = typeof ListObjectPoliciesResponseSchema.infer

export const ListOutgoingTypedLinksResponseSchema = type({
  'TypedLinkSpecifiers?': type(TypedLinkSpecifierListSchema).and(
    type('unknown').describe('Returns a typed link specifier as output.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
})

export type ListOutgoingTypedLinksResponseSchema = typeof ListOutgoingTypedLinksResponseSchema.infer

export const ListPolicyAttachmentsResponseSchema = type({
  'ObjectIdentifiers?': type(ObjectIdentifierListSchema).and(
    type('unknown').describe(
      'A list of <code>ObjectIdentifiers</code> to which the policy is attached.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
})

export type ListPolicyAttachmentsResponseSchema = typeof ListPolicyAttachmentsResponseSchema.infer

export const ListPublishedSchemaArnsResponseSchema = type({
  'SchemaArns?': type(ArnsSchema).and(type('unknown').describe('The ARNs of published schemas.')),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
})

export type ListPublishedSchemaArnsResponseSchema =
  typeof ListPublishedSchemaArnsResponseSchema.infer

export const TagKeySchema = type('string')

export type TagKeySchema = typeof TagKeySchema.infer

export const TagValueSchema = type('string')

export type TagValueSchema = typeof TagValueSchema.infer

export const TagSchema = type({
  'Key?': type(TagKeySchema).and(
    type('unknown').describe('The key that is associated with the tag.'),
  ),
  'Value?': type(TagValueSchema).and(
    type('unknown').describe('The value that is associated with the tag.'),
  ),
}).describe('The tag structure that contains a tag key and value.')

export type TagSchema = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagListSchema = typeof TagListSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of tag key value pairs that are associated with the response.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
    ),
  ),
})

export type ListTagsForResourceResponseSchema = typeof ListTagsForResourceResponseSchema.infer

export const InvalidTaggingRequestExceptionSchema = type('unknown')

export type InvalidTaggingRequestExceptionSchema = typeof InvalidTaggingRequestExceptionSchema.infer

export const ListTypedLinkFacetAttributesResponseSchema = type({
  'Attributes?': type(TypedLinkAttributeDefinitionListSchema).and(
    type('unknown').describe('An ordered set of attributes associate with the typed link.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
})

export type ListTypedLinkFacetAttributesResponseSchema =
  typeof ListTypedLinkFacetAttributesResponseSchema.infer

export const TypedLinkNameListSchema = type(TypedLinkNameSchema).array()

export type TypedLinkNameListSchema = typeof TypedLinkNameListSchema.infer

export const ListTypedLinkFacetNamesResponseSchema = type({
  'FacetNames?': type(TypedLinkNameListSchema).and(
    type('unknown').describe('The names of typed link facets that exist within the schema.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
})

export type ListTypedLinkFacetNamesResponseSchema =
  typeof ListTypedLinkFacetNamesResponseSchema.infer

export const LookupPolicyResponseSchema = type({
  'PolicyToPathList?': type(PolicyToPathListSchema).and(
    type('unknown').describe(
      'Provides list of path to policies. Policies contain <code>PolicyId</code>, <code>ObjectIdentifier</code>, and <code>PolicyType</code>. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
})

export type LookupPolicyResponseSchema = typeof LookupPolicyResponseSchema.infer

export const PublishSchemaResponseSchema = type({
  'PublishedSchemaArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN that is associated with the published schema. For more information, see <a>arns</a>.',
    ),
  ),
})

export type PublishSchemaResponseSchema = typeof PublishSchemaResponseSchema.infer

export const SchemaAlreadyPublishedExceptionSchema = type('unknown')

export type SchemaAlreadyPublishedExceptionSchema =
  typeof SchemaAlreadyPublishedExceptionSchema.infer

export const PutSchemaFromJsonResponseSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN of the schema to update.')),
})

export type PutSchemaFromJsonResponseSchema = typeof PutSchemaFromJsonResponseSchema.infer

export const InvalidSchemaDocExceptionSchema = type('unknown')

export type InvalidSchemaDocExceptionSchema = typeof InvalidSchemaDocExceptionSchema.infer

export const RemoveFacetFromObjectResponseSchema = type({})

export type RemoveFacetFromObjectResponseSchema = typeof RemoveFacetFromObjectResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponseSchema = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponseSchema = typeof UntagResourceResponseSchema.infer

export const UpdateFacetResponseSchema = type({})

export type UpdateFacetResponseSchema = typeof UpdateFacetResponseSchema.infer

export const FacetAttributeUpdateSchema = type({
  'Attribute?': type(FacetAttributeSchema).and(
    type('unknown').describe('The attribute to update.'),
  ),
  'Action?': type(UpdateActionTypeSchema).and(
    type('unknown').describe('The action to perform when updating the attribute.'),
  ),
}).describe('A structure that contains information used to update an attribute.')

export type FacetAttributeUpdateSchema = typeof FacetAttributeUpdateSchema.infer

export const InvalidFacetUpdateExceptionSchema = type('unknown')

export type InvalidFacetUpdateExceptionSchema = typeof InvalidFacetUpdateExceptionSchema.infer

export const UpdateLinkAttributesResponseSchema = type({})

export type UpdateLinkAttributesResponseSchema = typeof UpdateLinkAttributesResponseSchema.infer

export const UpdateObjectAttributesResponseSchema = type({
  'ObjectIdentifier?': type(ObjectIdentifierSchema).and(
    type('unknown').describe('The <code>ObjectIdentifier</code> of the updated object.'),
  ),
})

export type UpdateObjectAttributesResponseSchema = typeof UpdateObjectAttributesResponseSchema.infer

export const UpdateSchemaResponseSchema = type({
  'SchemaArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN that is associated with the updated schema. For more information, see <a>arns</a>.',
    ),
  ),
})

export type UpdateSchemaResponseSchema = typeof UpdateSchemaResponseSchema.infer

export const UpdateTypedLinkFacetResponseSchema = type({})

export type UpdateTypedLinkFacetResponseSchema = typeof UpdateTypedLinkFacetResponseSchema.infer

export const TypedLinkFacetAttributeUpdateSchema = type({
  Attribute: type(TypedLinkAttributeDefinitionSchema).and(
    type('unknown').describe('The attribute to update.'),
  ),
  Action: type(UpdateActionTypeSchema).and(
    type('unknown').describe('The action to perform when updating the attribute.'),
  ),
}).describe('A typed link facet attribute update.')

export type TypedLinkFacetAttributeUpdateSchema = typeof TypedLinkFacetAttributeUpdateSchema.infer

export const UpgradeAppliedSchemaResponseSchema = type({
  'UpgradedSchemaArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the upgraded schema that is returned as part of the response.',
    ),
  ),
  'DirectoryArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the directory that is returned as part of the response.'),
  ),
})

export type UpgradeAppliedSchemaResponseSchema = typeof UpgradeAppliedSchemaResponseSchema.infer

export const IncompatibleSchemaExceptionSchema = type('unknown')

export type IncompatibleSchemaExceptionSchema = typeof IncompatibleSchemaExceptionSchema.infer

export const UpgradePublishedSchemaResponseSchema = type({
  'UpgradedSchemaArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the upgraded schema that is returned as part of the response.',
    ),
  ),
})

export type UpgradePublishedSchemaResponseSchema = typeof UpgradePublishedSchemaResponseSchema.infer

export const AddFacetToObjectRequestSchema = type({
  SchemaFacet: type(SchemaFacetSchema).and(
    type('unknown').describe(
      'Identifiers for the facet that you are adding to the object. See <a>SchemaFacet</a> for details.',
    ),
  ),
  'ObjectAttributeList?': type(AttributeKeyAndValueListSchema).and(
    type('unknown').describe('Attributes on the facet that you are adding to the object.'),
  ),
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('A reference to the object you are adding the specified facet to.'),
  ),
})

export type AddFacetToObjectRequestSchema = typeof AddFacetToObjectRequestSchema.infer

export const ApplySchemaRequestSchema = type({
  PublishedSchemaArn: type(ArnSchema).and(
    type('unknown').describe(
      'Published schema Amazon Resource Name (ARN) that needs to be copied. For more information, see <a>arns</a>.',
    ),
  ),
})

export type ApplySchemaRequestSchema = typeof ApplySchemaRequestSchema.infer

export const AttachObjectRequestSchema = type({
  ParentReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('The parent object reference.'),
  ),
  ChildReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('The child object reference to be attached to the object.'),
  ),
  LinkName: type(LinkNameSchema).and(
    type('unknown').describe(
      'The link name with which the child object is attached to the parent.',
    ),
  ),
})

export type AttachObjectRequestSchema = typeof AttachObjectRequestSchema.infer

export const AttachPolicyRequestSchema = type({
  PolicyReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('The reference that is associated with the policy object.'),
  ),
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'The reference that identifies the object to which the policy will be attached.',
    ),
  ),
})

export type AttachPolicyRequestSchema = typeof AttachPolicyRequestSchema.infer

export const AttachToIndexRequestSchema = type({
  IndexReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('A reference to the index that you are attaching the object to.'),
  ),
  TargetReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('A reference to the object that you are attaching to the index.'),
  ),
})

export type AttachToIndexRequestSchema = typeof AttachToIndexRequestSchema.infer

export const AttachTypedLinkRequestSchema = type({
  SourceObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('Identifies the source object that the typed link will attach to.'),
  ),
  TargetObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('Identifies the target object that the typed link will attach to.'),
  ),
  TypedLinkFacet: type(TypedLinkSchemaAndFacetNameSchema).and(
    type('unknown').describe(
      'Identifies the typed link facet that is associated with the typed link.',
    ),
  ),
  Attributes: type(AttributeNameAndValueListSchema).and(
    type('unknown').describe('A set of attributes that are associated with the typed link.'),
  ),
})

export type AttachTypedLinkRequestSchema = typeof AttachTypedLinkRequestSchema.infer

export const BatchReadOperationListSchema = type(BatchReadOperationSchema).array()

export type BatchReadOperationListSchema = typeof BatchReadOperationListSchema.infer

export const ConsistencyLevelSchema = type("'SERIALIZABLE' | 'EVENTUAL'")

export type ConsistencyLevelSchema = typeof ConsistencyLevelSchema.infer

export const BatchReadRequestSchema = type({
  Operations: type(BatchReadOperationListSchema).and(
    type('unknown').describe('A list of operations that are part of the batch.'),
  ),
})

export type BatchReadRequestSchema = typeof BatchReadRequestSchema.infer

export const BatchWriteOperationListSchema = type(BatchWriteOperationSchema).array()

export type BatchWriteOperationListSchema = typeof BatchWriteOperationListSchema.infer

export const BatchWriteRequestSchema = type({
  Operations: type(BatchWriteOperationListSchema).and(
    type('unknown').describe('A list of operations that are part of the batch.'),
  ),
})

export type BatchWriteRequestSchema = typeof BatchWriteRequestSchema.infer

export const CreateDirectoryRequestSchema = type({
  Name: type(DirectoryNameSchema).and(
    type('unknown').describe(
      'The name of the <a>Directory</a>. Should be unique per account, per region.',
    ),
  ),
})

export type CreateDirectoryRequestSchema = typeof CreateDirectoryRequestSchema.infer

export const CreateFacetRequestSchema = type({
  Name: type(FacetNameSchema).and(
    type('unknown').describe('The name of the <a>Facet</a>, which is unique for a given schema.'),
  ),
  'Attributes?': type(FacetAttributeListSchema).and(
    type('unknown').describe('The attributes that are associated with the <a>Facet</a>.'),
  ),
  'ObjectType?': type(ObjectTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether a given object created from this facet is of type node, leaf node, policy or index.</p> <ul> <li> <p>Node: Can have multiple children but one parent.</p> </li> </ul> <ul> <li> <p>Leaf node: Cannot have children but can have multiple parents.</p> </li> </ul> <ul> <li> <p>Policy: Allows you to store a policy document and policy type. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.</p> </li> </ul> <ul> <li> <p>Index: Can be created with the Index API.</p> </li> </ul>',
    ),
  ),
  'FacetStyle?': type(FacetStyleSchema).and(
    type('unknown').describe(
      'There are two different styles that you can define on any given facet, <code>Static</code> and <code>Dynamic</code>. For static facets, all attributes must be defined in the schema. For dynamic facets, attributes can be defined during data plane operations.',
    ),
  ),
})

export type CreateFacetRequestSchema = typeof CreateFacetRequestSchema.infer

export const CreateIndexRequestSchema = type({
  OrderedIndexedAttributeList: type(AttributeKeyListSchema).and(
    type('unknown').describe(
      'Specifies the attributes that should be indexed on. Currently only a single attribute is supported.',
    ),
  ),
  IsUnique: type(BoolSchema).and(
    type('unknown').describe(
      'Indicates whether the attribute that is being indexed has unique values or not.',
    ),
  ),
  'ParentReference?': type(ObjectReferenceSchema).and(
    type('unknown').describe('A reference to the parent object that contains the index object.'),
  ),
  'LinkName?': type(LinkNameSchema).and(
    type('unknown').describe(
      'The name of the link between the parent object and the index object.',
    ),
  ),
})

export type CreateIndexRequestSchema = typeof CreateIndexRequestSchema.infer

export const CreateObjectRequestSchema = type({
  SchemaFacets: type(SchemaFacetListSchema).and(
    type('unknown').describe(
      'A list of schema facets to be associated with the object. Do not provide minor version components. See <a>SchemaFacet</a> for details.',
    ),
  ),
  'ObjectAttributeList?': type(AttributeKeyAndValueListSchema).and(
    type('unknown').describe(
      'The attribute map whose attribute ARN contains the key and attribute value as the map value.',
    ),
  ),
  'ParentReference?': type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'If specified, the parent reference to which this object will be attached.',
    ),
  ),
  'LinkName?': type(LinkNameSchema).and(
    type('unknown').describe('The name of link that is used to attach this object to a parent.'),
  ),
})

export type CreateObjectRequestSchema = typeof CreateObjectRequestSchema.infer

export const CreateSchemaRequestSchema = type({
  Name: type(SchemaNameSchema).and(
    type('unknown').describe(
      'The name that is associated with the schema. This is unique to each account and in each region.',
    ),
  ),
})

export type CreateSchemaRequestSchema = typeof CreateSchemaRequestSchema.infer

export const TypedLinkFacetSchema = type({
  Name: type(TypedLinkNameSchema).and(
    type('unknown').describe('The unique name of the typed link facet.'),
  ),
  Attributes: type(TypedLinkAttributeDefinitionListSchema).and(
    type('unknown').describe(
      'A set of key-value pairs associated with the typed link. Typed link attributes are used when you have data values that are related to the link itself, and not to one of the two objects being linked. Identity attributes also serve to distinguish the link from others of the same type between the same objects.',
    ),
  ),
  IdentityAttributeOrder: type(AttributeNameListSchema).and(
    type('unknown').describe(
      'The set of attributes that distinguish links made from this facet from each other, in the order of significance. Listing typed links can filter on the values of these attributes. See <a>ListOutgoingTypedLinks</a> and <a>ListIncomingTypedLinks</a> for details.',
    ),
  ),
}).describe(
  'Defines the typed links structure and its attributes. To create a typed link facet, use the <a>CreateTypedLinkFacet</a> API.',
)

export type TypedLinkFacetSchema = typeof TypedLinkFacetSchema.infer

export const CreateTypedLinkFacetRequestSchema = type({
  Facet: type(TypedLinkFacetSchema).and(
    type('unknown').describe(
      ' <a>Facet</a> structure that is associated with the typed link facet.',
    ),
  ),
})

export type CreateTypedLinkFacetRequestSchema = typeof CreateTypedLinkFacetRequestSchema.infer

export const DeleteDirectoryRequestSchema = type({})

export type DeleteDirectoryRequestSchema = typeof DeleteDirectoryRequestSchema.infer

export const DeleteFacetRequestSchema = type({
  Name: type(FacetNameSchema).and(type('unknown').describe('The name of the facet to delete.')),
})

export type DeleteFacetRequestSchema = typeof DeleteFacetRequestSchema.infer

export const DeleteObjectRequestSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('A reference that identifies the object.'),
  ),
})

export type DeleteObjectRequestSchema = typeof DeleteObjectRequestSchema.infer

export const DeleteSchemaRequestSchema = type({})

export type DeleteSchemaRequestSchema = typeof DeleteSchemaRequestSchema.infer

export const DeleteTypedLinkFacetRequestSchema = type({
  Name: type(TypedLinkNameSchema).and(
    type('unknown').describe('The unique name of the typed link facet.'),
  ),
})

export type DeleteTypedLinkFacetRequestSchema = typeof DeleteTypedLinkFacetRequestSchema.infer

export const DetachFromIndexRequestSchema = type({
  IndexReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('A reference to the index object.'),
  ),
  TargetReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('A reference to the object being detached from the index.'),
  ),
})

export type DetachFromIndexRequestSchema = typeof DetachFromIndexRequestSchema.infer

export const DetachObjectRequestSchema = type({
  ParentReference: type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'The parent reference from which the object with the specified link name is detached.',
    ),
  ),
  LinkName: type(LinkNameSchema).and(
    type('unknown').describe('The link name associated with the object that needs to be detached.'),
  ),
})

export type DetachObjectRequestSchema = typeof DetachObjectRequestSchema.infer

export const DetachPolicyRequestSchema = type({
  PolicyReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('Reference that identifies the policy object.'),
  ),
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'Reference that identifies the object whose policy object will be detached.',
    ),
  ),
})

export type DetachPolicyRequestSchema = typeof DetachPolicyRequestSchema.infer

export const DetachTypedLinkRequestSchema = type({
  TypedLinkSpecifier: type(TypedLinkSpecifierSchema).and(
    type('unknown').describe('Used to accept a typed link specifier as input.'),
  ),
})

export type DetachTypedLinkRequestSchema = typeof DetachTypedLinkRequestSchema.infer

export const DisableDirectoryRequestSchema = type({})

export type DisableDirectoryRequestSchema = typeof DisableDirectoryRequestSchema.infer

export const EnableDirectoryRequestSchema = type({})

export type EnableDirectoryRequestSchema = typeof EnableDirectoryRequestSchema.infer

export const FacetAttributeUpdateListSchema = type(FacetAttributeUpdateSchema).array()

export type FacetAttributeUpdateListSchema = typeof FacetAttributeUpdateListSchema.infer

export const GetAppliedSchemaVersionRequestSchema = type({
  SchemaArn: type(ArnSchema).and(type('unknown').describe('The ARN of the applied schema.')),
})

export type GetAppliedSchemaVersionRequestSchema = typeof GetAppliedSchemaVersionRequestSchema.infer

export const GetDirectoryRequestSchema = type({})

export type GetDirectoryRequestSchema = typeof GetDirectoryRequestSchema.infer

export const GetFacetRequestSchema = type({
  Name: type(FacetNameSchema).and(type('unknown').describe('The name of the facet to retrieve.')),
})

export type GetFacetRequestSchema = typeof GetFacetRequestSchema.infer

export const GetLinkAttributesRequestSchema = type({
  TypedLinkSpecifier: type(TypedLinkSpecifierSchema).and(
    type('unknown').describe('Allows a typed link specifier to be accepted as input.'),
  ),
  AttributeNames: type(AttributeNameListSchema).and(
    type('unknown').describe('A list of attribute names whose values will be retrieved.'),
  ),
  'ConsistencyLevel?': type(ConsistencyLevelSchema).and(
    type('unknown').describe(
      'The consistency level at which to retrieve the attributes on a typed link.',
    ),
  ),
})

export type GetLinkAttributesRequestSchema = typeof GetLinkAttributesRequestSchema.infer

export const GetObjectAttributesRequestSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'Reference that identifies the object whose attributes will be retrieved.',
    ),
  ),
  SchemaFacet: type(SchemaFacetSchema).and(
    type('unknown').describe(
      'Identifier for the facet whose attributes will be retrieved. See <a>SchemaFacet</a> for details.',
    ),
  ),
  AttributeNames: type(AttributeNameListSchema).and(
    type('unknown').describe('List of attribute names whose values will be retrieved.'),
  ),
})

export type GetObjectAttributesRequestSchema = typeof GetObjectAttributesRequestSchema.infer

export const GetObjectInformationRequestSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('A reference to the object.'),
  ),
})

export type GetObjectInformationRequestSchema = typeof GetObjectInformationRequestSchema.infer

export const GetSchemaAsJsonRequestSchema = type({})

export type GetSchemaAsJsonRequestSchema = typeof GetSchemaAsJsonRequestSchema.infer

export const GetTypedLinkFacetInformationRequestSchema = type({
  Name: type(TypedLinkNameSchema).and(
    type('unknown').describe('The unique name of the typed link facet.'),
  ),
})

export type GetTypedLinkFacetInformationRequestSchema =
  typeof GetTypedLinkFacetInformationRequestSchema.infer

export const ListAppliedSchemaArnsRequestSchema = type({
  DirectoryArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the directory you are listing.'),
  ),
  'SchemaArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The response for <code>ListAppliedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe('The maximum number of results to retrieve.'),
  ),
})

export type ListAppliedSchemaArnsRequestSchema = typeof ListAppliedSchemaArnsRequestSchema.infer

export const ListAttachedIndicesRequestSchema = type({
  TargetReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('A reference to the object that has indices attached.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe('The maximum number of results to retrieve.'),
  ),
})

export type ListAttachedIndicesRequestSchema = typeof ListAttachedIndicesRequestSchema.infer

export const ListDevelopmentSchemaArnsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe('The maximum number of results to retrieve.'),
  ),
})

export type ListDevelopmentSchemaArnsRequestSchema =
  typeof ListDevelopmentSchemaArnsRequestSchema.infer

export const ListDirectoriesRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe('The maximum number of results to retrieve.'),
  ),
  'state?': type(DirectoryStateSchema).and(
    type('unknown').describe(
      'The state of the directories in the list. Can be either Enabled, Disabled, or Deleted.',
    ),
  ),
})

export type ListDirectoriesRequestSchema = typeof ListDirectoriesRequestSchema.infer

export const ListFacetAttributesRequestSchema = type({
  Name: type(FacetNameSchema).and(
    type('unknown').describe('The name of the facet whose attributes will be retrieved.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe('The maximum number of results to retrieve.'),
  ),
})

export type ListFacetAttributesRequestSchema = typeof ListFacetAttributesRequestSchema.infer

export const ListFacetNamesRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe('The maximum number of results to retrieve.'),
  ),
})

export type ListFacetNamesRequestSchema = typeof ListFacetNamesRequestSchema.infer

export const ListIncomingTypedLinksRequestSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'Reference that identifies the object whose attributes will be listed.',
    ),
  ),
  'FilterAttributeRanges?': type(TypedLinkAttributeRangeListSchema).and(
    type('unknown').describe(
      'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
    ),
  ),
  'FilterTypedLink?': type(TypedLinkSchemaAndFacetNameSchema).and(
    type('unknown').describe(
      'Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe('The maximum number of results to retrieve.'),
  ),
  'ConsistencyLevel?': type(ConsistencyLevelSchema).and(
    type('unknown').describe('The consistency level to execute the request at.'),
  ),
})

export type ListIncomingTypedLinksRequestSchema = typeof ListIncomingTypedLinksRequestSchema.infer

export const ListIndexRequestSchema = type({
  'RangesOnIndexedValues?': type(ObjectAttributeRangeListSchema).and(
    type('unknown').describe('Specifies the ranges of indexed values that you want to query.'),
  ),
  IndexReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('The reference to the index to list.'),
  ),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe(
      'The maximum number of objects in a single page to retrieve from the index during a request. For more information, see <a href="http://docs.aws.amazon.com/clouddirectory/latest/developerguide/limits.html">Amazon Cloud Directory Limits</a>.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
})

export type ListIndexRequestSchema = typeof ListIndexRequestSchema.infer

export const ListManagedSchemaArnsRequestSchema = type({
  'SchemaArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The response for ListManagedSchemaArns. When this parameter is used, all minor version ARNs for a major version are listed.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe('The maximum number of results to retrieve.'),
  ),
})

export type ListManagedSchemaArnsRequestSchema = typeof ListManagedSchemaArnsRequestSchema.infer

export const ListObjectAttributesRequestSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'The reference that identifies the object whose attributes will be listed.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to be retrieved in a single call. This is an approximate number.',
    ),
  ),
  'FacetFilter?': type(SchemaFacetSchema).and(
    type('unknown').describe(
      'Used to filter the list of object attributes that are associated with a certain facet.',
    ),
  ),
})

export type ListObjectAttributesRequestSchema = typeof ListObjectAttributesRequestSchema.infer

export const ListObjectChildrenRequestSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'The reference that identifies the object for which child objects are being listed.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to be retrieved in a single call. This is an approximate number.',
    ),
  ),
})

export type ListObjectChildrenRequestSchema = typeof ListObjectChildrenRequestSchema.infer

export const ListObjectParentPathsRequestSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'The reference that identifies the object whose parent paths are listed.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to be retrieved in a single call. This is an approximate number.',
    ),
  ),
})

export type ListObjectParentPathsRequestSchema = typeof ListObjectParentPathsRequestSchema.infer

export const ListObjectParentsRequestSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'The reference that identifies the object for which parent objects are being listed.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to be retrieved in a single call. This is an approximate number.',
    ),
  ),
  'IncludeAllLinksToEachParent?': type(BoolSchema).and(
    type('unknown').describe(
      'When set to True, returns all <a>ListObjectParentsResponse$ParentLinks</a>. There could be multiple links between a parent-child pair.',
    ),
  ),
})

export type ListObjectParentsRequestSchema = typeof ListObjectParentsRequestSchema.infer

export const ListObjectPoliciesRequestSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'Reference that identifies the object for which policies will be listed.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to be retrieved in a single call. This is an approximate number.',
    ),
  ),
})

export type ListObjectPoliciesRequestSchema = typeof ListObjectPoliciesRequestSchema.infer

export const ListOutgoingTypedLinksRequestSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'A reference that identifies the object whose attributes will be listed.',
    ),
  ),
  'FilterAttributeRanges?': type(TypedLinkAttributeRangeListSchema).and(
    type('unknown').describe(
      'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
    ),
  ),
  'FilterTypedLink?': type(TypedLinkSchemaAndFacetNameSchema).and(
    type('unknown').describe(
      'Filters are interpreted in the order of the attributes defined on the typed link facet, not the order they are supplied to any API calls.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe('The maximum number of results to retrieve.'),
  ),
  'ConsistencyLevel?': type(ConsistencyLevelSchema).and(
    type('unknown').describe('The consistency level to execute the request at.'),
  ),
})

export type ListOutgoingTypedLinksRequestSchema = typeof ListOutgoingTypedLinksRequestSchema.infer

export const ListPolicyAttachmentsRequestSchema = type({
  PolicyReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('The reference that identifies the policy object.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to be retrieved in a single call. This is an approximate number.',
    ),
  ),
})

export type ListPolicyAttachmentsRequestSchema = typeof ListPolicyAttachmentsRequestSchema.infer

export const ListPublishedSchemaArnsRequestSchema = type({
  'SchemaArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The response for <code>ListPublishedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe('The maximum number of results to retrieve.'),
  ),
})

export type ListPublishedSchemaArnsRequestSchema = typeof ListPublishedSchemaArnsRequestSchema.infer

export const TagsNumberResultsSchema = type('number.integer >= 50')

export type TagsNumberResultsSchema = typeof TagsNumberResultsSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token. This is for future use. Currently pagination is not supported for tagging.',
    ),
  ),
  'MaxResults?': type(TagsNumberResultsSchema).and(
    type('unknown').describe(
      'The <code>MaxResults</code> parameter sets the maximum number of results returned in a single page. This is for future use and is not supported currently.',
    ),
  ),
})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const ListTypedLinkFacetAttributesRequestSchema = type({
  Name: type(TypedLinkNameSchema).and(
    type('unknown').describe('The unique name of the typed link facet.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe('The maximum number of results to retrieve.'),
  ),
})

export type ListTypedLinkFacetAttributesRequestSchema =
  typeof ListTypedLinkFacetAttributesRequestSchema.infer

export const ListTypedLinkFacetNamesRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('The pagination token.')),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe('The maximum number of results to retrieve.'),
  ),
})

export type ListTypedLinkFacetNamesRequestSchema = typeof ListTypedLinkFacetNamesRequestSchema.infer

export const LookupPolicyRequestSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe(
      'Reference that identifies the object whose policies will be looked up.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to request the next page of results.'),
  ),
  'MaxResults?': type(NumberResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to be retrieved in a single call. This is an approximate number.',
    ),
  ),
})

export type LookupPolicyRequestSchema = typeof LookupPolicyRequestSchema.infer

export const VersionSchema = type('string')
  .and(/^[a-zA-Z0-9._-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))

export type VersionSchema = typeof VersionSchema.infer

export const PublishSchemaRequestSchema = type({
  Version: type(VersionSchema).and(
    type('unknown').describe(
      'The major version under which the schema will be published. Schemas have both a major and minor version associated with them.',
    ),
  ),
  'MinorVersion?': type(VersionSchema).and(
    type('unknown').describe(
      'The minor version under which the schema will be published. This parameter is recommended. Schemas have both a major and minor version associated with them.',
    ),
  ),
  'Name?': type(SchemaNameSchema).and(
    type('unknown').describe(
      'The new name under which the schema will be published. If this is not provided, the development schema is considered.',
    ),
  ),
})

export type PublishSchemaRequestSchema = typeof PublishSchemaRequestSchema.infer

export const PutSchemaFromJsonRequestSchema = type({
  Document: type(SchemaJsonDocumentSchema).and(
    type('unknown').describe('The replacement JSON schema.'),
  ),
})

export type PutSchemaFromJsonRequestSchema = typeof PutSchemaFromJsonRequestSchema.infer

export const RemoveFacetFromObjectRequestSchema = type({
  SchemaFacet: type(SchemaFacetSchema).and(
    type('unknown').describe('The facet to remove. See <a>SchemaFacet</a> for details.'),
  ),
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('A reference to the object to remove the facet from.'),
  ),
})

export type RemoveFacetFromObjectRequestSchema = typeof RemoveFacetFromObjectRequestSchema.infer

export const RuleKeySchema = type('string')
  .and(/^[a-zA-Z0-9._-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type RuleKeySchema = typeof RuleKeySchema.infer

export const RuleParameterKeySchema = type('string')

export type RuleParameterKeySchema = typeof RuleParameterKeySchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyListSchema = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
    ),
  ),
  Tags: type(TagListSchema).and(type('unknown').describe('A list of tag key-value pairs.')),
})

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const TypedLinkFacetAttributeUpdateListSchema = type(
  TypedLinkFacetAttributeUpdateSchema,
).array()

export type TypedLinkFacetAttributeUpdateListSchema =
  typeof TypedLinkFacetAttributeUpdateListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('Keys of the tag that need to be removed from the resource.'),
  ),
})

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer

export const UpdateFacetRequestSchema = type({
  Name: type(FacetNameSchema).and(type('unknown').describe('The name of the facet.')),
  'AttributeUpdates?': type(FacetAttributeUpdateListSchema).and(
    type('unknown').describe(
      'List of attributes that need to be updated in a given schema <a>Facet</a>. Each attribute is followed by <code>AttributeAction</code>, which specifies the type of update operation to perform. ',
    ),
  ),
  'ObjectType?': type(ObjectTypeSchema).and(
    type('unknown').describe(
      'The object type that is associated with the facet. See <a>CreateFacetRequest$ObjectType</a> for more details.',
    ),
  ),
})

export type UpdateFacetRequestSchema = typeof UpdateFacetRequestSchema.infer

export const UpdateLinkAttributesRequestSchema = type({
  TypedLinkSpecifier: type(TypedLinkSpecifierSchema).and(
    type('unknown').describe('Allows a typed link specifier to be accepted as input.'),
  ),
  AttributeUpdates: type(LinkAttributeUpdateListSchema).and(
    type('unknown').describe('The attributes update structure.'),
  ),
})

export type UpdateLinkAttributesRequestSchema = typeof UpdateLinkAttributesRequestSchema.infer

export const UpdateObjectAttributesRequestSchema = type({
  ObjectReference: type(ObjectReferenceSchema).and(
    type('unknown').describe('The reference that identifies the object.'),
  ),
  AttributeUpdates: type(ObjectAttributeUpdateListSchema).and(
    type('unknown').describe('The attributes update structure.'),
  ),
})

export type UpdateObjectAttributesRequestSchema = typeof UpdateObjectAttributesRequestSchema.infer

export const UpdateSchemaRequestSchema = type({
  Name: type(SchemaNameSchema).and(type('unknown').describe('The name of the schema.')),
})

export type UpdateSchemaRequestSchema = typeof UpdateSchemaRequestSchema.infer

export const UpdateTypedLinkFacetRequestSchema = type({
  Name: type(TypedLinkNameSchema).and(
    type('unknown').describe('The unique name of the typed link facet.'),
  ),
  AttributeUpdates: type(TypedLinkFacetAttributeUpdateListSchema).and(
    type('unknown').describe('Attributes update structure.'),
  ),
  IdentityAttributeOrder: type(AttributeNameListSchema).and(
    type('unknown').describe(
      'The order of identity attributes for the facet, from most significant to least significant. The ability to filter typed links considers the order that the attributes are defined on the typed link facet. When providing ranges to a typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range. Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls. For more information about identity attributes, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
    ),
  ),
})

export type UpdateTypedLinkFacetRequestSchema = typeof UpdateTypedLinkFacetRequestSchema.infer

export const UpgradeAppliedSchemaRequestSchema = type({
  PublishedSchemaArn: type(ArnSchema).and(
    type('unknown').describe('The revision of the published schema to upgrade the directory to.'),
  ),
  DirectoryArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN for the directory to which the upgraded schema will be applied.',
    ),
  ),
  'DryRun?': type(BoolSchema).and(
    type('unknown').describe(
      'Used for testing whether the major version schemas are backward compatible or not. If schema compatibility fails, an exception would be thrown else the call would succeed but no changes will be saved. This parameter is optional.',
    ),
  ),
})

export type UpgradeAppliedSchemaRequestSchema = typeof UpgradeAppliedSchemaRequestSchema.infer

export const UpgradePublishedSchemaRequestSchema = type({
  DevelopmentSchemaArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the development schema with the changes used for the upgrade.',
    ),
  ),
  PublishedSchemaArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the published schema to be upgraded.'),
  ),
  MinorVersion: type(VersionSchema).and(
    type('unknown').describe(
      'Identifies the minor version of the published schema that will be created. This parameter is NOT optional.',
    ),
  ),
  'DryRun?': type(BoolSchema).and(
    type('unknown').describe(
      'Used for testing whether the Development schema provided is backwards compatible, or not, with the publish schema provided by the user to be upgraded. If schema compatibility fails, an exception would be thrown else the call would succeed. This parameter is optional and defaults to false.',
    ),
  ),
})

export type UpgradePublishedSchemaRequestSchema = typeof UpgradePublishedSchemaRequestSchema.infer

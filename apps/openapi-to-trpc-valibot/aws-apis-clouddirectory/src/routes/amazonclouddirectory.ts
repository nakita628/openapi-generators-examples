import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AddFacetToObjectResponseSchema,
  ApplySchemaResponseSchema,
  ArnSchema,
  AttachObjectResponseSchema,
  AttachPolicyResponseSchema,
  AttachToIndexResponseSchema,
  AttachTypedLinkResponseSchema,
  AttributeKeyAndValueSchema,
  AttributeKeySchema,
  AttributeNameAndValueListSchema,
  AttributeNameAndValueSchema,
  AttributeNameListSchema,
  AttributeNameSchema,
  BatchReadOperationSchema,
  BatchReadResponseSchema,
  BatchWriteOperationSchema,
  BatchWriteResponseSchema,
  CreateDirectoryResponseSchema,
  CreateFacetResponseSchema,
  CreateIndexResponseSchema,
  CreateObjectResponseSchema,
  CreateSchemaResponseSchema,
  CreateTypedLinkFacetResponseSchema,
  DeleteDirectoryResponseSchema,
  DeleteFacetResponseSchema,
  DeleteObjectResponseSchema,
  DeleteSchemaResponseSchema,
  DeleteTypedLinkFacetResponseSchema,
  DetachFromIndexResponseSchema,
  DetachObjectResponseSchema,
  DetachPolicyResponseSchema,
  DisableDirectoryResponseSchema,
  EnableDirectoryResponseSchema,
  FacetAttributeSchema,
  FacetAttributeUpdateSchema,
  FacetNameSchema,
  GetAppliedSchemaVersionResponseSchema,
  GetDirectoryResponseSchema,
  GetFacetResponseSchema,
  GetLinkAttributesResponseSchema,
  GetObjectAttributesResponseSchema,
  GetObjectInformationResponseSchema,
  GetSchemaAsJsonResponseSchema,
  GetTypedLinkFacetInformationResponseSchema,
  LinkAttributeUpdateSchema,
  ListAppliedSchemaArnsResponseSchema,
  ListAttachedIndicesResponseSchema,
  ListDevelopmentSchemaArnsResponseSchema,
  ListDirectoriesResponseSchema,
  ListFacetAttributesResponseSchema,
  ListFacetNamesResponseSchema,
  ListIncomingTypedLinksResponseSchema,
  ListIndexResponseSchema,
  ListManagedSchemaArnsResponseSchema,
  ListObjectAttributesResponseSchema,
  ListObjectChildrenResponseSchema,
  ListObjectParentPathsResponseSchema,
  ListObjectParentsResponseSchema,
  ListObjectPoliciesResponseSchema,
  ListOutgoingTypedLinksResponseSchema,
  ListPolicyAttachmentsResponseSchema,
  ListPublishedSchemaArnsResponseSchema,
  ListTagsForResourceResponseSchema,
  ListTypedLinkFacetAttributesResponseSchema,
  ListTypedLinkFacetNamesResponseSchema,
  LookupPolicyResponseSchema,
  ObjectAttributeRangeSchema,
  ObjectAttributeUpdateSchema,
  ObjectReferenceSchema,
  PublishSchemaResponseSchema,
  PutSchemaFromJsonResponseSchema,
  RemoveFacetFromObjectResponseSchema,
  SchemaFacetSchema,
  SelectorObjectReferenceSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  TypedLinkAttributeDefinitionListSchema,
  TypedLinkAttributeRangeSchema,
  TypedLinkFacetAttributeUpdateSchema,
  TypedLinkNameSchema,
  TypedLinkSchemaAndFacetNameSchema,
  UntagResourceResponseSchema,
  UpdateFacetResponseSchema,
  UpdateLinkAttributesResponseSchema,
  UpdateObjectAttributesResponseSchema,
  UpdateSchemaResponseSchema,
  UpdateTypedLinkFacetResponseSchema,
  UpgradeAppliedSchemaResponseSchema,
  UpgradePublishedSchemaResponseSchema,
} from '../components'

const t = initTRPC.create()

export const amazonclouddirectoryRouter = t.router({
  putAmazonclouddirectory20170111ObjectFacetsXAmzDataPartition: t.procedure
    .input(
      v.object({
        SchemaFacet: v.pipe(
          v.partial(
            v.object({
              SchemaArn: v.intersect([
                ArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                  ),
                ),
              ]),
              FacetName: v.intersect([
                FacetNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The name of the facet. If this value is set, SchemaArn must also be set.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('A facet.'),
        ),
        ObjectAttributeList: v.optional(
          v.pipe(
            v.array(AttributeKeyAndValueSchema),
            v.description('Attributes on the facet that you are adding to the object.'),
          ),
        ),
        ObjectReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
      }),
    )
    .output(AddFacetToObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111SchemaApplyXAmzDataPartition: t.procedure
    .input(
      v.object({
        PublishedSchemaArn: v.pipe(
          v.string(),
          v.description(
            'Published schema Amazon Resource Name (ARN) that needs to be copied. For more information, see <a>arns</a>.',
          ),
        ),
      }),
    )
    .output(ApplySchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111ObjectAttachXAmzDataPartition: t.procedure
    .input(
      v.object({
        ParentReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
        ChildReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
        LinkName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The link name with which the child object is attached to the parent.'),
        ),
      }),
    )
    .output(AttachObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111PolicyAttachXAmzDataPartition: t.procedure
    .input(
      v.object({
        PolicyReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
        ObjectReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
      }),
    )
    .output(AttachPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111IndexAttachXAmzDataPartition: t.procedure
    .input(
      v.object({
        IndexReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
        TargetReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
      }),
    )
    .output(AttachToIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111TypedlinkAttachXAmzDataPartition: t.procedure
    .input(
      v.object({
        SourceObjectReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
        TargetObjectReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
        TypedLinkFacet: v.pipe(
          v.partial(
            v.object({
              SchemaArn: v.intersect([
                ArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
                  ),
                ),
              ]),
              TypedLinkName: v.intersect([
                TypedLinkNameSchema,
                v.pipe(v.any(), v.description('The unique name of the typed link facet.')),
              ]),
            }),
          ),
          v.description(
            'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
          ),
        ),
        Attributes: v.pipe(
          v.array(AttributeNameAndValueSchema),
          v.description('A set of attributes that are associated with the typed link.'),
        ),
      }),
    )
    .output(AttachTypedLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111BatchreadXAmzDataPartition: t.procedure
    .input(
      v.object({
        Operations: v.pipe(
          v.array(BatchReadOperationSchema),
          v.description('A list of operations that are part of the batch.'),
        ),
      }),
    )
    .output(BatchReadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111BatchwriteXAmzDataPartition: t.procedure
    .input(
      v.object({
        Operations: v.pipe(
          v.array(BatchWriteOperationSchema),
          v.description('A list of operations that are part of the batch.'),
        ),
      }),
    )
    .output(BatchWriteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111DirectoryCreateXAmzDataPartition: t.procedure
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'The name of the <a>Directory</a>. Should be unique per account, per region.',
          ),
        ),
      }),
    )
    .output(CreateDirectoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111FacetCreateXAmzDataPartition: t.procedure
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The name of the <a>Facet</a>, which is unique for a given schema.'),
        ),
        Attributes: v.optional(
          v.pipe(
            v.array(FacetAttributeSchema),
            v.description('The attributes that are associated with the <a>Facet</a>.'),
          ),
        ),
        ObjectType: v.optional(
          v.pipe(
            v.picklist(['NODE', 'LEAF_NODE', 'POLICY', 'INDEX']),
            v.description(
              '<p>Specifies whether a given object created from this facet is of type node, leaf node, policy or index.</p> <ul> <li> <p>Node: Can have multiple children but one parent.</p> </li> </ul> <ul> <li> <p>Leaf node: Cannot have children but can have multiple parents.</p> </li> </ul> <ul> <li> <p>Policy: Allows you to store a policy document and policy type. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.</p> </li> </ul> <ul> <li> <p>Index: Can be created with the Index API.</p> </li> </ul>',
            ),
          ),
        ),
        FacetStyle: v.optional(
          v.pipe(
            v.picklist(['STATIC', 'DYNAMIC']),
            v.description(
              'There are two different styles that you can define on any given facet, <code>Static</code> and <code>Dynamic</code>. For static facets, all attributes must be defined in the schema. For dynamic facets, attributes can be defined during data plane operations.',
            ),
          ),
        ),
      }),
    )
    .output(CreateFacetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111IndexXAmzDataPartition: t.procedure
    .input(
      v.object({
        OrderedIndexedAttributeList: v.pipe(
          v.array(AttributeKeySchema),
          v.description(
            'Specifies the attributes that should be indexed on. Currently only a single attribute is supported.',
          ),
        ),
        IsUnique: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the attribute that is being indexed has unique values or not.',
          ),
        ),
        ParentReference: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Selector: v.intersect([
                  SelectorObjectReferenceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The reference that identifies an object.'),
          ),
        ),
        LinkName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description('The name of the link between the parent object and the index object.'),
          ),
        ),
      }),
    )
    .output(CreateIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111ObjectXAmzDataPartition: t.procedure
    .input(
      v.object({
        SchemaFacets: v.pipe(
          v.array(SchemaFacetSchema),
          v.description(
            'A list of schema facets to be associated with the object. Do not provide minor version components. See <a>SchemaFacet</a> for details.',
          ),
        ),
        ObjectAttributeList: v.optional(
          v.pipe(
            v.array(AttributeKeyAndValueSchema),
            v.description(
              'The attribute map whose attribute ARN contains the key and attribute value as the map value.',
            ),
          ),
        ),
        ParentReference: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Selector: v.intersect([
                  SelectorObjectReferenceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The reference that identifies an object.'),
          ),
        ),
        LinkName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description('The name of link that is used to attach this object to a parent.'),
          ),
        ),
      }),
    )
    .output(CreateObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111SchemaCreate: t.procedure
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description(
            'The name that is associated with the schema. This is unique to each account and in each region.',
          ),
        ),
      }),
    )
    .output(CreateSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111TypedlinkFacetCreateXAmzDataPartition: t.procedure
    .input(
      v.object({
        Facet: v.pipe(
          v.partial(
            v.object({
              Name: v.intersect([
                TypedLinkNameSchema,
                v.pipe(v.any(), v.description('The unique name of the typed link facet.')),
              ]),
              Attributes: v.intersect([
                TypedLinkAttributeDefinitionListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A set of key-value pairs associated with the typed link. Typed link attributes are used when you have data values that are related to the link itself, and not to one of the two objects being linked. Identity attributes also serve to distinguish the link from others of the same type between the same objects.',
                  ),
                ),
              ]),
              IdentityAttributeOrder: v.intersect([
                AttributeNameListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The set of attributes that distinguish links made from this facet from each other, in the order of significance. Listing typed links can filter on the values of these attributes. See <a>ListOutgoingTypedLinks</a> and <a>ListIncomingTypedLinks</a> for details.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Defines the typed links structure and its attributes. To create a typed link facet, use the <a>CreateTypedLinkFacet</a> API.',
          ),
        ),
      }),
    )
    .output(CreateTypedLinkFacetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111DirectoryXAmzDataPartition: t.procedure
    .output(DeleteDirectoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111FacetDeleteXAmzDataPartition: t.procedure
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The name of the facet to delete.'),
        ),
      }),
    )
    .output(DeleteFacetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111ObjectDeleteXAmzDataPartition: t.procedure
    .input(
      v.object({
        ObjectReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
      }),
    )
    .output(DeleteObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111SchemaXAmzDataPartition: t.procedure
    .output(DeleteSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111TypedlinkFacetDeleteXAmzDataPartition: t.procedure
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/)),
          v.description('The unique name of the typed link facet.'),
        ),
      }),
    )
    .output(DeleteTypedLinkFacetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111IndexDetachXAmzDataPartition: t.procedure
    .input(
      v.object({
        IndexReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
        TargetReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
      }),
    )
    .output(DetachFromIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111ObjectDetachXAmzDataPartition: t.procedure
    .input(
      v.object({
        ParentReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
        LinkName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The link name associated with the object that needs to be detached.'),
        ),
      }),
    )
    .output(DetachObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111PolicyDetachXAmzDataPartition: t.procedure
    .input(
      v.object({
        PolicyReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
        ObjectReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
      }),
    )
    .output(DetachPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111TypedlinkDetachXAmzDataPartition: t.procedure
    .input(
      v.object({
        TypedLinkSpecifier: v.pipe(
          v.partial(
            v.object({
              TypedLinkFacet: v.intersect([
                TypedLinkSchemaAndFacetNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Identifies the typed link facet that is associated with the typed link.',
                  ),
                ),
              ]),
              SourceObjectReference: v.intersect([
                ObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description('Identifies the source object that the typed link will attach to.'),
                ),
              ]),
              TargetObjectReference: v.intersect([
                ObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description('Identifies the target object that the typed link will attach to.'),
                ),
              ]),
              IdentityAttributeValues: v.intersect([
                AttributeNameAndValueListSchema,
                v.pipe(v.any(), v.description('Identifies the attribute value to update.')),
              ]),
            }),
          ),
          v.description(
            'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111DirectoryDisableXAmzDataPartition: t.procedure
    .output(DisableDirectoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111DirectoryEnableXAmzDataPartition: t.procedure
    .output(EnableDirectoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111SchemaGetappliedschema: t.procedure
    .input(
      v.object({ SchemaArn: v.pipe(v.string(), v.description('The ARN of the applied schema.')) }),
    )
    .output(GetAppliedSchemaVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111DirectoryGetXAmzDataPartition: t.procedure
    .output(GetDirectoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111FacetXAmzDataPartition: t.procedure
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The name of the facet.'),
        ),
        AttributeUpdates: v.optional(
          v.pipe(
            v.array(FacetAttributeUpdateSchema),
            v.description(
              'List of attributes that need to be updated in a given schema <a>Facet</a>. Each attribute is followed by <code>AttributeAction</code>, which specifies the type of update operation to perform. ',
            ),
          ),
        ),
        ObjectType: v.optional(
          v.pipe(
            v.picklist(['NODE', 'LEAF_NODE', 'POLICY', 'INDEX']),
            v.description(
              'The object type that is associated with the facet. See <a>CreateFacetRequest$ObjectType</a> for more details.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateFacetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111FacetXAmzDataPartition: t.procedure
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The name of the facet to retrieve.'),
        ),
      }),
    )
    .output(GetFacetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111TypedlinkAttributesGetXAmzDataPartition: t.procedure
    .input(
      v.object({
        TypedLinkSpecifier: v.pipe(
          v.partial(
            v.object({
              TypedLinkFacet: v.intersect([
                TypedLinkSchemaAndFacetNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Identifies the typed link facet that is associated with the typed link.',
                  ),
                ),
              ]),
              SourceObjectReference: v.intersect([
                ObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description('Identifies the source object that the typed link will attach to.'),
                ),
              ]),
              TargetObjectReference: v.intersect([
                ObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description('Identifies the target object that the typed link will attach to.'),
                ),
              ]),
              IdentityAttributeValues: v.intersect([
                AttributeNameAndValueListSchema,
                v.pipe(v.any(), v.description('Identifies the attribute value to update.')),
              ]),
            }),
          ),
          v.description(
            'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
          ),
        ),
        AttributeNames: v.pipe(
          v.array(AttributeNameSchema),
          v.description('A list of attribute names whose values will be retrieved.'),
        ),
        ConsistencyLevel: v.optional(
          v.pipe(
            v.picklist(['SERIALIZABLE', 'EVENTUAL']),
            v.description(
              'The consistency level at which to retrieve the attributes on a typed link.',
            ),
          ),
        ),
      }),
    )
    .output(GetLinkAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111ObjectAttributesGetXAmzDataPartition: t.procedure
    .input(
      v.object({
        ObjectReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
        SchemaFacet: v.pipe(
          v.partial(
            v.object({
              SchemaArn: v.intersect([
                ArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                  ),
                ),
              ]),
              FacetName: v.intersect([
                FacetNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The name of the facet. If this value is set, SchemaArn must also be set.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('A facet.'),
        ),
        AttributeNames: v.pipe(
          v.array(AttributeNameSchema),
          v.description('List of attribute names whose values will be retrieved.'),
        ),
      }),
    )
    .output(GetObjectAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111ObjectInformationXAmzDataPartition: t.procedure
    .input(
      v.object({
        ObjectReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
      }),
    )
    .output(GetObjectInformationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111SchemaJsonXAmzDataPartition: t.procedure
    .input(
      v.object({ Document: v.pipe(v.string(), v.description('The replacement JSON schema.')) }),
    )
    .output(PutSchemaFromJsonResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111SchemaJsonXAmzDataPartition: t.procedure
    .output(GetSchemaAsJsonResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111TypedlinkFacetGetXAmzDataPartition: t.procedure
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/)),
          v.description('The unique name of the typed link facet.'),
        ),
      }),
    )
    .output(GetTypedLinkFacetInformationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111SchemaApplied: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        DirectoryArn: v.pipe(
          v.string(),
          v.description('The ARN of the directory you are listing.'),
        ),
        SchemaArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The response for <code>ListAppliedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
            ),
          ),
        ),
      }),
    )
    .output(ListAppliedSchemaArnsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111ObjectIndicesXAmzDataPartition: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        TargetReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
      }),
    )
    .output(ListAttachedIndicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111SchemaDevelopment: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListDevelopmentSchemaArnsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111DirectoryList: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          state: v.pipe(
            v.picklist(['ENABLED', 'DISABLED', 'DELETED']),
            v.description(
              'The state of the directories in the list. Can be either Enabled, Disabled, or Deleted.',
            ),
          ),
        }),
      ),
    )
    .output(ListDirectoriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111FacetAttributesXAmzDataPartition: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The name of the facet whose attributes will be retrieved.'),
        ),
      }),
    )
    .output(ListFacetAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111FacetListXAmzDataPartition: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListFacetNamesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111TypedlinkIncomingXAmzDataPartition: t.procedure
    .input(
      v.object({
        ObjectReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
        FilterAttributeRanges: v.optional(
          v.pipe(
            v.array(TypedLinkAttributeRangeSchema),
            v.description(
              'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
            ),
          ),
        ),
        FilterTypedLink: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SchemaArn: v.intersect([
                  ArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
                    ),
                  ),
                ]),
                TypedLinkName: v.intersect([
                  TypedLinkNameSchema,
                  v.pipe(v.any(), v.description('The unique name of the typed link facet.')),
                ]),
              }),
            ),
            v.description(
              'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
            ),
          ),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.description('The pagination token.'))),
        MaxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('The maximum number of results to retrieve.'),
          ),
        ),
        ConsistencyLevel: v.optional(
          v.pipe(
            v.picklist(['SERIALIZABLE', 'EVENTUAL']),
            v.description('The consistency level to execute the request at.'),
          ),
        ),
      }),
    )
    .output(ListIncomingTypedLinksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111IndexTargetsXAmzDataPartition: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        RangesOnIndexedValues: v.optional(
          v.pipe(
            v.array(ObjectAttributeRangeSchema),
            v.description('Specifies the ranges of indexed values that you want to query.'),
          ),
        ),
        IndexReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
      }),
    )
    .output(ListIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111SchemaManaged: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          SchemaArn: v.pipe(
            v.string(),
            v.description(
              'The response for ListManagedSchemaArns. When this parameter is used, all minor version ARNs for a major version are listed.',
            ),
          ),
        }),
      ),
    )
    .output(ListManagedSchemaArnsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111ObjectAttributesXAmzDataPartition: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ObjectReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
        FacetFilter: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SchemaArn: v.intersect([
                  ArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                    ),
                  ),
                ]),
                FacetName: v.intersect([
                  FacetNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the facet. If this value is set, SchemaArn must also be set.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('A facet.'),
          ),
        ),
      }),
    )
    .output(ListObjectAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111ObjectChildrenXAmzDataPartition: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ObjectReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
      }),
    )
    .output(ListObjectChildrenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111ObjectParentpathsXAmzDataPartition: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ObjectReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
      }),
    )
    .output(ListObjectParentPathsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111ObjectParentXAmzDataPartition: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ObjectReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
        IncludeAllLinksToEachParent: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When set to True, returns all <a>ListObjectParentsResponse$ParentLinks</a>. There could be multiple links between a parent-child pair.',
            ),
          ),
        ),
      }),
    )
    .output(ListObjectParentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111ObjectPolicyXAmzDataPartition: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ObjectReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
      }),
    )
    .output(ListObjectPoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111TypedlinkOutgoingXAmzDataPartition: t.procedure
    .input(
      v.object({
        ObjectReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
        FilterAttributeRanges: v.optional(
          v.pipe(
            v.array(TypedLinkAttributeRangeSchema),
            v.description(
              'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
            ),
          ),
        ),
        FilterTypedLink: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SchemaArn: v.intersect([
                  ArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
                    ),
                  ),
                ]),
                TypedLinkName: v.intersect([
                  TypedLinkNameSchema,
                  v.pipe(v.any(), v.description('The unique name of the typed link facet.')),
                ]),
              }),
            ),
            v.description(
              'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
            ),
          ),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.description('The pagination token.'))),
        MaxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('The maximum number of results to retrieve.'),
          ),
        ),
        ConsistencyLevel: v.optional(
          v.pipe(
            v.picklist(['SERIALIZABLE', 'EVENTUAL']),
            v.description('The consistency level to execute the request at.'),
          ),
        ),
      }),
    )
    .output(ListOutgoingTypedLinksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111PolicyAttachmentXAmzDataPartition: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        PolicyReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
      }),
    )
    .output(ListPolicyAttachmentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111SchemaPublished: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          SchemaArn: v.pipe(
            v.string(),
            v.description(
              'The response for <code>ListPublishedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
            ),
          ),
        }),
      ),
    )
    .output(ListPublishedSchemaArnsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111Tags: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ResourceArn: v.pipe(
          v.string(),
          v.description(
            'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
          ),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111TypedlinkFacetAttributesXAmzDataPartition: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/)),
          v.description('The unique name of the typed link facet.'),
        ),
      }),
    )
    .output(ListTypedLinkFacetAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111TypedlinkFacetListXAmzDataPartition: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListTypedLinkFacetNamesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111PolicyLookupXAmzDataPartition: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ObjectReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
      }),
    )
    .output(LookupPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111SchemaPublishXAmzDataPartition: t.procedure
    .input(
      v.object({
        Version: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(10)),
          v.description(
            'The major version under which the schema will be published. Schemas have both a major and minor version associated with them.',
          ),
        ),
        MinorVersion: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9._-]*$/),
              v.minCodePoints(1),
              v.maxCodePoints(10),
            ),
            v.description(
              'The minor version under which the schema will be published. This parameter is recommended. Schemas have both a major and minor version associated with them.',
            ),
          ),
        ),
        Name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9._-]*$/),
              v.minCodePoints(1),
              v.maxCodePoints(32),
            ),
            v.description(
              'The new name under which the schema will be published. If this is not provided, the development schema is considered.',
            ),
          ),
        ),
      }),
    )
    .output(PublishSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111ObjectFacetsDeleteXAmzDataPartition: t.procedure
    .input(
      v.object({
        SchemaFacet: v.pipe(
          v.partial(
            v.object({
              SchemaArn: v.intersect([
                ArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                  ),
                ),
              ]),
              FacetName: v.intersect([
                FacetNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The name of the facet. If this value is set, SchemaArn must also be set.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('A facet.'),
        ),
        ObjectReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
      }),
    )
    .output(RemoveFacetFromObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111TagsAdd: t.procedure
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.string(),
          v.description(
            'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
          ),
        ),
        Tags: v.pipe(v.array(TagSchema), v.description('A list of tag key-value pairs.')),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111TagsRemove: t.procedure
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.string(),
          v.description(
            'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
          ),
        ),
        TagKeys: v.pipe(
          v.array(TagKeySchema),
          v.description('Keys of the tag that need to be removed from the resource.'),
        ),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAmazonclouddirectory20170111TypedlinkAttributesUpdateXAmzDataPartition: t.procedure
    .input(
      v.object({
        TypedLinkSpecifier: v.pipe(
          v.partial(
            v.object({
              TypedLinkFacet: v.intersect([
                TypedLinkSchemaAndFacetNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Identifies the typed link facet that is associated with the typed link.',
                  ),
                ),
              ]),
              SourceObjectReference: v.intersect([
                ObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description('Identifies the source object that the typed link will attach to.'),
                ),
              ]),
              TargetObjectReference: v.intersect([
                ObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description('Identifies the target object that the typed link will attach to.'),
                ),
              ]),
              IdentityAttributeValues: v.intersect([
                AttributeNameAndValueListSchema,
                v.pipe(v.any(), v.description('Identifies the attribute value to update.')),
              ]),
            }),
          ),
          v.description(
            'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
          ),
        ),
        AttributeUpdates: v.pipe(
          v.array(LinkAttributeUpdateSchema),
          v.description('The attributes update structure.'),
        ),
      }),
    )
    .output(UpdateLinkAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111ObjectUpdateXAmzDataPartition: t.procedure
    .input(
      v.object({
        ObjectReference: v.pipe(
          v.partial(
            v.object({
              Selector: v.intersect([
                SelectorObjectReferenceSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The reference that identifies an object.'),
        ),
        AttributeUpdates: v.pipe(
          v.array(ObjectAttributeUpdateSchema),
          v.description('The attributes update structure.'),
        ),
      }),
    )
    .output(UpdateObjectAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111SchemaUpdateXAmzDataPartition: t.procedure
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description('The name of the schema.'),
        ),
      }),
    )
    .output(UpdateSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111TypedlinkFacetXAmzDataPartition: t.procedure
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/)),
          v.description('The unique name of the typed link facet.'),
        ),
        AttributeUpdates: v.pipe(
          v.array(TypedLinkFacetAttributeUpdateSchema),
          v.description('Attributes update structure.'),
        ),
        IdentityAttributeOrder: v.pipe(
          v.array(AttributeNameSchema),
          v.description(
            'The order of identity attributes for the facet, from most significant to least significant. The ability to filter typed links considers the order that the attributes are defined on the typed link facet. When providing ranges to a typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range. Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls. For more information about identity attributes, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
          ),
        ),
      }),
    )
    .output(UpdateTypedLinkFacetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111SchemaUpgradeapplied: t.procedure
    .input(
      v.object({
        PublishedSchemaArn: v.pipe(
          v.string(),
          v.description('The revision of the published schema to upgrade the directory to.'),
        ),
        DirectoryArn: v.pipe(
          v.string(),
          v.description('The ARN for the directory to which the upgraded schema will be applied.'),
        ),
        DryRun: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Used for testing whether the major version schemas are backward compatible or not. If schema compatibility fails, an exception would be thrown else the call would succeed but no changes will be saved. This parameter is optional.',
            ),
          ),
        ),
      }),
    )
    .output(UpgradeAppliedSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAmazonclouddirectory20170111SchemaUpgradepublished: t.procedure
    .input(
      v.object({
        DevelopmentSchemaArn: v.pipe(
          v.string(),
          v.description('The ARN of the development schema with the changes used for the upgrade.'),
        ),
        PublishedSchemaArn: v.pipe(
          v.string(),
          v.description('The ARN of the published schema to be upgraded.'),
        ),
        MinorVersion: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.minCodePoints(1), v.maxCodePoints(10)),
          v.description(
            'Identifies the minor version of the published schema that will be created. This parameter is NOT optional.',
          ),
        ),
        DryRun: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Used for testing whether the Development schema provided is backwards compatible, or not, with the publish schema provided by the user to be upgraded. If schema compatibility fails, an exception would be thrown else the call would succeed. This parameter is optional and defaults to false.',
            ),
          ),
        ),
      }),
    )
    .output(UpgradePublishedSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

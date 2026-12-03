import { os } from '@orpc/server'
import * as z from 'zod'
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

export const putAmazonclouddirectory20170111ObjectFacetsXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/object/facets#x-amz-data-partition',
    description:
      'Adds a new <a>Facet</a> to an object. An object can have more than one facet applied on it.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SchemaFacet: z
        .object({
          SchemaArn: z
            .intersection(
              ArnSchema,
              z
                .any()
                .meta({
                  description:
                    'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                }),
            )
            .exactOptional(),
          FacetName: z
            .intersection(
              FacetNameSchema,
              z
                .any()
                .meta({
                  description:
                    'The name of the facet. If this value is set, SchemaArn must also be set.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'A facet.' }),
      ObjectAttributeList: z
        .array(AttributeKeyAndValueSchema)
        .meta({ description: 'Attributes on the facet that you are adding to the object.' })
        .exactOptional(),
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
    }),
  )
  .output(AddFacetToObjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111SchemaApplyXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/schema/apply#x-amz-data-partition',
    description:
      'Copies the input published schema, at the specified version, into the <a>Directory</a> with the same name and version as that of the published schema.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PublishedSchemaArn: z
        .string()
        .meta({
          description:
            'Published schema Amazon Resource Name (ARN) that needs to be copied. For more information, see <a>arns</a>.',
        }),
    }),
  )
  .output(ApplySchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111ObjectAttachXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/object/attach#x-amz-data-partition',
    description:
      '<p>Attaches an existing object to another object. An object can be accessed in two ways:</p> <ol> <li> <p>Using the path</p> </li> <li> <p>Using <code>ObjectIdentifier</code> </p> </li> </ol>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ParentReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      ChildReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      LinkName: z
        .string()
        .regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/)
        .min(1)
        .max(64)
        .meta({
          description: 'The link name with which the child object is attached to the parent.',
        }),
    }),
  )
  .output(AttachObjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111PolicyAttachXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/policy/attach#x-amz-data-partition',
    description:
      'Attaches a policy object to a regular object. An object can have a limited number of attached policies.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PolicyReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
    }),
  )
  .output(AttachPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111IndexAttachXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/index/attach#x-amz-data-partition',
    description: 'Attaches the specified object to the specified index.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      IndexReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      TargetReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
    }),
  )
  .output(AttachToIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111TypedlinkAttachXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/typedlink/attach#x-amz-data-partition',
    description:
      'Attaches a typed link to a specified source and target object. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SourceObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      TargetObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      TypedLinkFacet: z
        .object({
          SchemaArn: z
            .intersection(
              ArnSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
                }),
            )
            .exactOptional(),
          TypedLinkName: z
            .intersection(
              TypedLinkNameSchema,
              z.any().meta({ description: 'The unique name of the typed link facet.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
        }),
      Attributes: z
        .array(AttributeNameAndValueSchema)
        .meta({ description: 'A set of attributes that are associated with the typed link.' }),
    }),
  )
  .output(AttachTypedLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111BatchreadXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/batchread#x-amz-data-partition',
    description: 'Performs all the read operations in a batch. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Operations: z
        .array(BatchReadOperationSchema)
        .meta({ description: 'A list of operations that are part of the batch.' }),
    }),
  )
  .output(BatchReadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111BatchwriteXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/batchwrite#x-amz-data-partition',
    description:
      'Performs all the write operations in a batch. Either all the operations succeed or none.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Operations: z
        .array(BatchWriteOperationSchema)
        .meta({ description: 'A list of operations that are part of the batch.' }),
    }),
  )
  .output(BatchWriteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111DirectoryCreateXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/directory/create#x-amz-data-partition',
    description:
      '<p>Creates a <a>Directory</a> by copying the published schema into the directory. A directory cannot be created without a schema.</p> <p>You can also quickly create a directory using a managed schema, called the <code>QuickStartSchema</code>. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_managed.html">Managed Schema</a> in the <i>Amazon Cloud Directory Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9._-]*$/)
        .min(1)
        .max(64)
        .meta({
          description:
            'The name of the <a>Directory</a>. Should be unique per account, per region.',
        }),
    }),
  )
  .output(CreateDirectoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111FacetCreateXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/facet/create#x-amz-data-partition',
    description:
      'Creates a new <a>Facet</a> in a schema. Facet creation is allowed only in development or applied schemas.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9._-]*$/)
        .min(1)
        .max(64)
        .meta({ description: 'The name of the <a>Facet</a>, which is unique for a given schema.' }),
      Attributes: z
        .array(FacetAttributeSchema)
        .meta({ description: 'The attributes that are associated with the <a>Facet</a>.' })
        .exactOptional(),
      ObjectType: z
        .enum(['NODE', 'LEAF_NODE', 'POLICY', 'INDEX'])
        .meta({
          description:
            '<p>Specifies whether a given object created from this facet is of type node, leaf node, policy or index.</p> <ul> <li> <p>Node: Can have multiple children but one parent.</p> </li> </ul> <ul> <li> <p>Leaf node: Cannot have children but can have multiple parents.</p> </li> </ul> <ul> <li> <p>Policy: Allows you to store a policy document and policy type. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.</p> </li> </ul> <ul> <li> <p>Index: Can be created with the Index API.</p> </li> </ul>',
        })
        .exactOptional(),
      FacetStyle: z
        .enum(['STATIC', 'DYNAMIC'])
        .meta({
          description:
            'There are two different styles that you can define on any given facet, <code>Static</code> and <code>Dynamic</code>. For static facets, all attributes must be defined in the schema. For dynamic facets, attributes can be defined during data plane operations.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateFacetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111IndexXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/index#x-amz-data-partition',
    description:
      'Creates an index object. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/indexing_search.html">Indexing and search</a> for more information.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      OrderedIndexedAttributeList: z
        .array(AttributeKeySchema)
        .meta({
          description:
            'Specifies the attributes that should be indexed on. Currently only a single attribute is supported.',
        }),
      IsUnique: z
        .boolean()
        .meta({
          description:
            'Indicates whether the attribute that is being indexed has unique values or not.',
        }),
      ParentReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' })
        .exactOptional(),
      LinkName: z
        .string()
        .regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/)
        .min(1)
        .max(64)
        .meta({
          description: 'The name of the link between the parent object and the index object.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111ObjectXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/object#x-amz-data-partition',
    description:
      'Creates an object in a <a>Directory</a>. Additionally attaches the object to a parent, if a parent reference and <code>LinkName</code> is specified. An object is simply a collection of <a>Facet</a> attributes. You can also use this API call to create a policy object, if the facet from which you create the object is a policy facet. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SchemaFacets: z
        .array(SchemaFacetSchema)
        .meta({
          description:
            'A list of schema facets to be associated with the object. Do not provide minor version components. See <a>SchemaFacet</a> for details.',
        }),
      ObjectAttributeList: z
        .array(AttributeKeyAndValueSchema)
        .meta({
          description:
            'The attribute map whose attribute ARN contains the key and attribute value as the map value.',
        })
        .exactOptional(),
      ParentReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' })
        .exactOptional(),
      LinkName: z
        .string()
        .regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/)
        .min(1)
        .max(64)
        .meta({ description: 'The name of link that is used to attach this object to a parent.' })
        .exactOptional(),
    }),
  )
  .output(CreateObjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111SchemaCreate = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/schema/create',
    description:
      '<p>Creates a new schema in a development state. A schema can exist in three phases:</p> <ul> <li> <p> <i>Development:</i> This is a mutable phase of the schema. All new schemas are in the development phase. Once the schema is finalized, it can be published.</p> </li> <li> <p> <i>Published:</i> Published schemas are immutable and have a version associated with them.</p> </li> <li> <p> <i>Applied:</i> Applied schemas are mutable in a way that allows you to add new schema facets. You can also add new, nonrequired attributes to existing schema facets. You can apply only published schemas to directories. </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9._-]*$/)
        .min(1)
        .max(32)
        .meta({
          description:
            'The name that is associated with the schema. This is unique to each account and in each region.',
        }),
    }),
  )
  .output(CreateSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111TypedlinkFacetCreateXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/typedlink/facet/create#x-amz-data-partition',
    description:
      'Creates a <a>TypedLinkFacet</a>. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Facet: z
        .object({
          Name: z
            .intersection(
              TypedLinkNameSchema,
              z.any().meta({ description: 'The unique name of the typed link facet.' }),
            )
            .exactOptional(),
          Attributes: z
            .intersection(
              TypedLinkAttributeDefinitionListSchema,
              z
                .any()
                .meta({
                  description:
                    'A set of key-value pairs associated with the typed link. Typed link attributes are used when you have data values that are related to the link itself, and not to one of the two objects being linked. Identity attributes also serve to distinguish the link from others of the same type between the same objects.',
                }),
            )
            .exactOptional(),
          IdentityAttributeOrder: z
            .intersection(
              AttributeNameListSchema,
              z
                .any()
                .meta({
                  description:
                    'The set of attributes that distinguish links made from this facet from each other, in the order of significance. Listing typed links can filter on the values of these attributes. See <a>ListOutgoingTypedLinks</a> and <a>ListIncomingTypedLinks</a> for details.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Defines the typed links structure and its attributes. To create a typed link facet, use the <a>CreateTypedLinkFacet</a> API.',
        }),
    }),
  )
  .output(CreateTypedLinkFacetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111DirectoryXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/directory#x-amz-data-partition',
    description:
      'Deletes a directory. Only disabled directories can be deleted. A deleted directory cannot be undone. Exercise extreme caution when deleting directories.',
    successDescription: 'Success',
  })
  .output(DeleteDirectoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111FacetDeleteXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/facet/delete#x-amz-data-partition',
    description:
      'Deletes a given <a>Facet</a>. All attributes and <a>Rule</a>s that are associated with the facet will be deleted. Only development schema facets are allowed deletion.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9._-]*$/)
        .min(1)
        .max(64)
        .meta({ description: 'The name of the facet to delete.' }),
    }),
  )
  .output(DeleteFacetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111ObjectDeleteXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/object/delete#x-amz-data-partition',
    description:
      'Deletes an object and its associated attributes. Only objects with no children and no parents can be deleted. The maximum number of attributes that can be deleted during an object deletion is 30. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/limits.html">Amazon Cloud Directory Limits</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
    }),
  )
  .output(DeleteObjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111SchemaXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/schema#x-amz-data-partition',
    description:
      'Deletes a given schema. Schemas in a development and published state can only be deleted. ',
    successDescription: 'Success',
  })
  .output(DeleteSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111TypedlinkFacetDeleteXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/typedlink/facet/delete#x-amz-data-partition',
    description:
      'Deletes a <a>TypedLinkFacet</a>. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9._-]*$/)
        .meta({ description: 'The unique name of the typed link facet.' }),
    }),
  )
  .output(DeleteTypedLinkFacetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111IndexDetachXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/index/detach#x-amz-data-partition',
    description: 'Detaches the specified object from the specified index.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      IndexReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      TargetReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
    }),
  )
  .output(DetachFromIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111ObjectDetachXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/object/detach#x-amz-data-partition',
    description:
      'Detaches a given object from the parent object. The object that is to be detached from the parent is specified by the link name.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ParentReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      LinkName: z
        .string()
        .regex(/[^\/\[\]\(\):\{\}#@!?\s\\;]+/)
        .min(1)
        .max(64)
        .meta({
          description: 'The link name associated with the object that needs to be detached.',
        }),
    }),
  )
  .output(DetachObjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111PolicyDetachXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/policy/detach#x-amz-data-partition',
    description: 'Detaches a policy from an object.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PolicyReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
    }),
  )
  .output(DetachPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111TypedlinkDetachXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/typedlink/detach#x-amz-data-partition',
    description:
      'Detaches a typed link from a specified source and target object. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TypedLinkSpecifier: z
        .object({
          TypedLinkFacet: z
            .intersection(
              TypedLinkSchemaAndFacetNameSchema,
              z
                .any()
                .meta({
                  description:
                    'Identifies the typed link facet that is associated with the typed link.',
                }),
            )
            .exactOptional(),
          SourceObjectReference: z
            .intersection(
              ObjectReferenceSchema,
              z
                .any()
                .meta({
                  description: 'Identifies the source object that the typed link will attach to.',
                }),
            )
            .exactOptional(),
          TargetObjectReference: z
            .intersection(
              ObjectReferenceSchema,
              z
                .any()
                .meta({
                  description: 'Identifies the target object that the typed link will attach to.',
                }),
            )
            .exactOptional(),
          IdentityAttributeValues: z
            .intersection(
              AttributeNameAndValueListSchema,
              z.any().meta({ description: 'Identifies the attribute value to update.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111DirectoryDisableXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/directory/disable#x-amz-data-partition',
    description:
      'Disables the specified directory. Disabled directories cannot be read or written to. Only enabled directories can be disabled. Disabled directories may be reenabled.',
    successDescription: 'Success',
  })
  .output(DisableDirectoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111DirectoryEnableXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/directory/enable#x-amz-data-partition',
    description:
      'Enables the specified directory. Only disabled directories can be enabled. Once enabled, the directory can then be read and written to.',
    successDescription: 'Success',
  })
  .output(EnableDirectoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111SchemaGetappliedschema = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/schema/getappliedschema',
    description: 'Returns current applied schema version ARN, including the minor version in use.',
    successDescription: 'Success',
  })
  .input(
    z.object({ SchemaArn: z.string().meta({ description: 'The ARN of the applied schema.' }) }),
  )
  .output(GetAppliedSchemaVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111DirectoryGetXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/directory/get#x-amz-data-partition',
    description: 'Retrieves metadata about a directory.',
    successDescription: 'Success',
  })
  .output(GetDirectoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111FacetXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/facet#x-amz-data-partition',
    description:
      'Gets details of the <a>Facet</a>, such as facet name, attributes, <a>Rule</a>s, or <code>ObjectType</code>. You can call this on all kinds of schema facets -- published, development, or applied.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9._-]*$/)
        .min(1)
        .max(64)
        .meta({ description: 'The name of the facet to retrieve.' }),
    }),
  )
  .output(GetFacetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111FacetXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/facet#x-amz-data-partition',
    description:
      '<p>Does the following:</p> <ol> <li> <p>Adds new <code>Attributes</code>, <code>Rules</code>, or <code>ObjectTypes</code>.</p> </li> <li> <p>Updates existing <code>Attributes</code>, <code>Rules</code>, or <code>ObjectTypes</code>.</p> </li> <li> <p>Deletes existing <code>Attributes</code>, <code>Rules</code>, or <code>ObjectTypes</code>.</p> </li> </ol>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9._-]*$/)
        .min(1)
        .max(64)
        .meta({ description: 'The name of the facet.' }),
      AttributeUpdates: z
        .array(FacetAttributeUpdateSchema)
        .meta({
          description:
            'List of attributes that need to be updated in a given schema <a>Facet</a>. Each attribute is followed by <code>AttributeAction</code>, which specifies the type of update operation to perform. ',
        })
        .exactOptional(),
      ObjectType: z
        .enum(['NODE', 'LEAF_NODE', 'POLICY', 'INDEX'])
        .meta({
          description:
            'The object type that is associated with the facet. See <a>CreateFacetRequest$ObjectType</a> for more details.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateFacetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111TypedlinkAttributesGetXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/typedlink/attributes/get#x-amz-data-partition',
    description: 'Retrieves attributes that are associated with a typed link.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TypedLinkSpecifier: z
        .object({
          TypedLinkFacet: z
            .intersection(
              TypedLinkSchemaAndFacetNameSchema,
              z
                .any()
                .meta({
                  description:
                    'Identifies the typed link facet that is associated with the typed link.',
                }),
            )
            .exactOptional(),
          SourceObjectReference: z
            .intersection(
              ObjectReferenceSchema,
              z
                .any()
                .meta({
                  description: 'Identifies the source object that the typed link will attach to.',
                }),
            )
            .exactOptional(),
          TargetObjectReference: z
            .intersection(
              ObjectReferenceSchema,
              z
                .any()
                .meta({
                  description: 'Identifies the target object that the typed link will attach to.',
                }),
            )
            .exactOptional(),
          IdentityAttributeValues: z
            .intersection(
              AttributeNameAndValueListSchema,
              z.any().meta({ description: 'Identifies the attribute value to update.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
        }),
      AttributeNames: z
        .array(AttributeNameSchema)
        .meta({ description: 'A list of attribute names whose values will be retrieved.' }),
      ConsistencyLevel: z
        .enum(['SERIALIZABLE', 'EVENTUAL'])
        .meta({
          description: 'The consistency level at which to retrieve the attributes on a typed link.',
        })
        .exactOptional(),
    }),
  )
  .output(GetLinkAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111ObjectAttributesGetXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/object/attributes/get#x-amz-data-partition',
    description: 'Retrieves attributes within a facet that are associated with an object.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      SchemaFacet: z
        .object({
          SchemaArn: z
            .intersection(
              ArnSchema,
              z
                .any()
                .meta({
                  description:
                    'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                }),
            )
            .exactOptional(),
          FacetName: z
            .intersection(
              FacetNameSchema,
              z
                .any()
                .meta({
                  description:
                    'The name of the facet. If this value is set, SchemaArn must also be set.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'A facet.' }),
      AttributeNames: z
        .array(AttributeNameSchema)
        .meta({ description: 'List of attribute names whose values will be retrieved.' }),
    }),
  )
  .output(GetObjectAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111ObjectInformationXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/object/information#x-amz-data-partition',
    description: 'Retrieves metadata about an object.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
    }),
  )
  .output(GetObjectInformationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111SchemaJsonXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/schema/json#x-amz-data-partition',
    description:
      'Retrieves a JSON representation of the schema. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_jsonformat.html#schemas_json">JSON Schema Format</a> for more information.',
    successDescription: 'Success',
  })
  .output(GetSchemaAsJsonResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111SchemaJsonXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/schema/json#x-amz-data-partition',
    description:
      'Allows a schema to be updated using JSON upload. Only available for development schemas. See <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_jsonformat.html#schemas_json">JSON Schema Format</a> for more information.',
    successDescription: 'Success',
  })
  .input(z.object({ Document: z.string().meta({ description: 'The replacement JSON schema.' }) }))
  .output(PutSchemaFromJsonResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111TypedlinkFacetGetXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/typedlink/facet/get#x-amz-data-partition',
    description:
      'Returns the identity attribute order for a specific <a>TypedLinkFacet</a>. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9._-]*$/)
        .meta({ description: 'The unique name of the typed link facet.' }),
    }),
  )
  .output(GetTypedLinkFacetInformationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111SchemaApplied = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/schema/applied',
    description:
      'Lists schema major versions applied to a directory. If <code>SchemaArn</code> is provided, lists the minor version.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      DirectoryArn: z.string().meta({ description: 'The ARN of the directory you are listing.' }),
      SchemaArn: z
        .string()
        .meta({
          description:
            'The response for <code>ListAppliedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
        })
        .exactOptional(),
    }),
  )
  .output(ListAppliedSchemaArnsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111ObjectIndicesXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/object/indices#x-amz-data-partition',
    description: 'Lists indices attached to the specified object.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      TargetReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
    }),
  )
  .output(ListAttachedIndicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111SchemaDevelopment = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/schema/development',
    description: 'Retrieves each Amazon Resource Name (ARN) of schemas in the development state.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListDevelopmentSchemaArnsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111DirectoryList = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/directory/list',
    description: 'Lists directories created within an account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      state: z
        .enum(['ENABLED', 'DISABLED', 'DELETED'])
        .meta({
          description:
            'The state of the directories in the list. Can be either Enabled, Disabled, or Deleted.',
        })
        .exactOptional(),
    }),
  )
  .output(ListDirectoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111FacetAttributesXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/facet/attributes#x-amz-data-partition',
    description: 'Retrieves attributes attached to the facet.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9._-]*$/)
        .min(1)
        .max(64)
        .meta({ description: 'The name of the facet whose attributes will be retrieved.' }),
    }),
  )
  .output(ListFacetAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111FacetListXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/facet/list#x-amz-data-partition',
    description: 'Retrieves the names of facets that exist in a schema.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListFacetNamesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111TypedlinkIncomingXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/typedlink/incoming#x-amz-data-partition',
    description:
      'Returns a paginated list of all the incoming <a>TypedLinkSpecifier</a> information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      FilterAttributeRanges: z
        .array(TypedLinkAttributeRangeSchema)
        .meta({
          description:
            'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
        })
        .exactOptional(),
      FilterTypedLink: z
        .object({
          SchemaArn: z
            .intersection(
              ArnSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
                }),
            )
            .exactOptional(),
          TypedLinkName: z
            .intersection(
              TypedLinkNameSchema,
              z.any().meta({ description: 'The unique name of the typed link facet.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
        })
        .exactOptional(),
      NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .meta({ description: 'The maximum number of results to retrieve.' })
        .exactOptional(),
      ConsistencyLevel: z
        .enum(['SERIALIZABLE', 'EVENTUAL'])
        .meta({ description: 'The consistency level to execute the request at.' })
        .exactOptional(),
    }),
  )
  .output(ListIncomingTypedLinksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111IndexTargetsXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/index/targets#x-amz-data-partition',
    description: 'Lists objects attached to the specified index.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      RangesOnIndexedValues: z
        .array(ObjectAttributeRangeSchema)
        .meta({ description: 'Specifies the ranges of indexed values that you want to query.' })
        .exactOptional(),
      IndexReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
    }),
  )
  .output(ListIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111SchemaManaged = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/schema/managed',
    description:
      'Lists the major version families of each managed schema. If a major version ARN is provided as SchemaArn, the minor version revisions in that family are listed instead.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      SchemaArn: z
        .string()
        .meta({
          description:
            'The response for ListManagedSchemaArns. When this parameter is used, all minor version ARNs for a major version are listed.',
        })
        .exactOptional(),
    }),
  )
  .output(ListManagedSchemaArnsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111ObjectAttributesXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/object/attributes#x-amz-data-partition',
    description: 'Lists all attributes that are associated with an object. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      FacetFilter: z
        .object({
          SchemaArn: z
            .intersection(
              ArnSchema,
              z
                .any()
                .meta({
                  description:
                    'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                }),
            )
            .exactOptional(),
          FacetName: z
            .intersection(
              FacetNameSchema,
              z
                .any()
                .meta({
                  description:
                    'The name of the facet. If this value is set, SchemaArn must also be set.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'A facet.' })
        .exactOptional(),
    }),
  )
  .output(ListObjectAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111ObjectChildrenXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/object/children#x-amz-data-partition',
    description:
      'Returns a paginated list of child objects that are associated with a given object.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
    }),
  )
  .output(ListObjectChildrenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111ObjectParentpathsXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/object/parentpaths#x-amz-data-partition',
    description:
      '<p>Retrieves all available parent paths for any object type such as node, leaf node, policy node, and index node objects. For more information about objects, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directorystructure.html">Directory Structure</a>.</p> <p>Use this API to evaluate all parents for an object. The call returns all objects from the root of the directory up to the requested object. The API returns the number of paths based on user-defined <code>MaxResults</code>, in case there are multiple paths to the parent. The order of the paths and nodes returned is consistent among multiple API calls unless the objects are deleted or moved. Paths not leading to the directory root are ignored from the target object.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
    }),
  )
  .output(ListObjectParentPathsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111ObjectParentXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/object/parent#x-amz-data-partition',
    description:
      'Lists parent objects that are associated with a given object in pagination fashion.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      IncludeAllLinksToEachParent: z
        .boolean()
        .meta({
          description:
            'When set to True, returns all <a>ListObjectParentsResponse$ParentLinks</a>. There could be multiple links between a parent-child pair.',
        })
        .exactOptional(),
    }),
  )
  .output(ListObjectParentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111ObjectPolicyXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/object/policy#x-amz-data-partition',
    description: 'Returns policies attached to an object in pagination fashion.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
    }),
  )
  .output(ListObjectPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111TypedlinkOutgoingXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/typedlink/outgoing#x-amz-data-partition',
    description:
      'Returns a paginated list of all the outgoing <a>TypedLinkSpecifier</a> information for an object. It also supports filtering by typed link facet and identity attributes. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      FilterAttributeRanges: z
        .array(TypedLinkAttributeRangeSchema)
        .meta({
          description:
            'Provides range filters for multiple attributes. When providing ranges to typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range.',
        })
        .exactOptional(),
      FilterTypedLink: z
        .object({
          SchemaArn: z
            .intersection(
              ArnSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Name (ARN) that is associated with the schema. For more information, see <a>arns</a>.',
                }),
            )
            .exactOptional(),
          TypedLinkName: z
            .intersection(
              TypedLinkNameSchema,
              z.any().meta({ description: 'The unique name of the typed link facet.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Identifies the schema Amazon Resource Name (ARN) and facet name for the typed link.',
        })
        .exactOptional(),
      NextToken: z.string().meta({ description: 'The pagination token.' }).exactOptional(),
      MaxResults: z
        .int()
        .min(1)
        .meta({ description: 'The maximum number of results to retrieve.' })
        .exactOptional(),
      ConsistencyLevel: z
        .enum(['SERIALIZABLE', 'EVENTUAL'])
        .meta({ description: 'The consistency level to execute the request at.' })
        .exactOptional(),
    }),
  )
  .output(ListOutgoingTypedLinksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111PolicyAttachmentXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/policy/attachment#x-amz-data-partition',
    description:
      'Returns all of the <code>ObjectIdentifiers</code> to which a given policy is attached.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      PolicyReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
    }),
  )
  .output(ListPolicyAttachmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111SchemaPublished = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/schema/published',
    description:
      'Lists the major version families of each published schema. If a major version ARN is provided as <code>SchemaArn</code>, the minor version revisions in that family are listed instead.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      SchemaArn: z
        .string()
        .meta({
          description:
            'The response for <code>ListPublishedSchemaArns</code> when this parameter is used will list all minor version ARNs for a major version.',
        })
        .exactOptional(),
    }),
  )
  .output(ListPublishedSchemaArnsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111Tags = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/tags',
    description:
      'Returns tags for a resource. Tagging is currently supported only for directories with a limit of 50 tags per directory. All 50 tags are returned for a given directory with this API call.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ResourceArn: z
        .string()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
        }),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111TypedlinkFacetAttributesXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/typedlink/facet/attributes#x-amz-data-partition',
    description:
      'Returns a paginated list of all attribute definitions for a particular <a>TypedLinkFacet</a>. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9._-]*$/)
        .meta({ description: 'The unique name of the typed link facet.' }),
    }),
  )
  .output(ListTypedLinkFacetAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111TypedlinkFacetListXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/typedlink/facet/list#x-amz-data-partition',
    description:
      'Returns a paginated list of <code>TypedLink</code> facet names for a particular schema. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListTypedLinkFacetNamesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111PolicyLookupXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/policy/lookup#x-amz-data-partition',
    description:
      'Lists all policies from the root of the <a>Directory</a> to the object specified. If there are no policies present, an empty list is returned. If policies are present, and if some objects don\'t have the policies attached, it returns the <code>ObjectIdentifier</code> for such objects. If policies are present, it returns <code>ObjectIdentifier</code>, <code>policyId</code>, and <code>policyType</code>. Paths that don\'t lead to the root from the target object are ignored. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/key_concepts_directory.html#key_concepts_policies">Policies</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
    }),
  )
  .output(LookupPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111SchemaPublishXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/schema/publish#x-amz-data-partition',
    description:
      'Publishes a development schema with a major version and a recommended minor version.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Version: z
        .string()
        .regex(/^[a-zA-Z0-9._-]*$/)
        .min(1)
        .max(10)
        .meta({
          description:
            'The major version under which the schema will be published. Schemas have both a major and minor version associated with them.',
        }),
      MinorVersion: z
        .string()
        .regex(/^[a-zA-Z0-9._-]*$/)
        .min(1)
        .max(10)
        .meta({
          description:
            'The minor version under which the schema will be published. This parameter is recommended. Schemas have both a major and minor version associated with them.',
        })
        .exactOptional(),
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9._-]*$/)
        .min(1)
        .max(32)
        .meta({
          description:
            'The new name under which the schema will be published. If this is not provided, the development schema is considered.',
        })
        .exactOptional(),
    }),
  )
  .output(PublishSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111ObjectFacetsDeleteXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/object/facets/delete#x-amz-data-partition',
    description: 'Removes the specified facet from the specified object.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SchemaFacet: z
        .object({
          SchemaArn: z
            .intersection(
              ArnSchema,
              z
                .any()
                .meta({
                  description:
                    'The ARN of the schema that contains the facet with no minor component. See <a>arns</a> and <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/schemas_inplaceschemaupgrade.html">In-Place Schema Upgrade</a> for a description of when to provide minor versions. If this value is set, FacetName must also be set.',
                }),
            )
            .exactOptional(),
          FacetName: z
            .intersection(
              FacetNameSchema,
              z
                .any()
                .meta({
                  description:
                    'The name of the facet. If this value is set, SchemaArn must also be set.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'A facet.' }),
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
    }),
  )
  .output(RemoveFacetFromObjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111TagsAdd = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/tags/add',
    description: 'An API operation for adding tags to a resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceArn: z
        .string()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
        }),
      Tags: z.array(TagSchema).meta({ description: 'A list of tag key-value pairs.' }),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111TagsRemove = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/tags/remove',
    description: 'An API operation for removing tags from a resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceArn: z
        .string()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource. Tagging is only supported for directories.',
        }),
      TagKeys: z
        .array(TagKeySchema)
        .meta({ description: 'Keys of the tag that need to be removed from the resource.' }),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAmazonclouddirectory20170111TypedlinkAttributesUpdateXAmzDataPartition = os
  .route({
    method: 'POST',
    path: '/amazonclouddirectory/2017-01-11/typedlink/attributes/update#x-amz-data-partition',
    description:
      'Updates a given typed link’s attributes. Attributes to be updated must not contribute to the typed link’s identity, as defined by its <code>IdentityAttributeOrder</code>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TypedLinkSpecifier: z
        .object({
          TypedLinkFacet: z
            .intersection(
              TypedLinkSchemaAndFacetNameSchema,
              z
                .any()
                .meta({
                  description:
                    'Identifies the typed link facet that is associated with the typed link.',
                }),
            )
            .exactOptional(),
          SourceObjectReference: z
            .intersection(
              ObjectReferenceSchema,
              z
                .any()
                .meta({
                  description: 'Identifies the source object that the typed link will attach to.',
                }),
            )
            .exactOptional(),
          TargetObjectReference: z
            .intersection(
              ObjectReferenceSchema,
              z
                .any()
                .meta({
                  description: 'Identifies the target object that the typed link will attach to.',
                }),
            )
            .exactOptional(),
          IdentityAttributeValues: z
            .intersection(
              AttributeNameAndValueListSchema,
              z.any().meta({ description: 'Identifies the attribute value to update.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Contains all the information that is used to uniquely identify a typed link. The parameters discussed in this topic are used to uniquely specify the typed link being operated on. The <a>AttachTypedLink</a> API returns a typed link specifier while the <a>DetachTypedLink</a> API accepts one as input. Similarly, the <a>ListIncomingTypedLinks</a> and <a>ListOutgoingTypedLinks</a> API operations provide typed link specifiers as output. You can also construct a typed link specifier from scratch.',
        }),
      AttributeUpdates: z
        .array(LinkAttributeUpdateSchema)
        .meta({ description: 'The attributes update structure.' }),
    }),
  )
  .output(UpdateLinkAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111ObjectUpdateXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/object/update#x-amz-data-partition',
    description: "Updates a given object's attributes.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      ObjectReference: z
        .object({
          Selector: z
            .intersection(
              SelectorObjectReferenceSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>A path selector supports easy selection of an object by the parent/child links leading to it from the directory root. Use the link names from each parent/child link to construct the path. Path selectors start with a slash (/) and link names are separated by slashes. For more information about paths, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_access_objects.html">Access Objects</a>. You can identify an object in one of the following ways:</p> <ul> <li> <p> <i>$ObjectIdentifier</i> - An object identifier is an opaque string provided by Amazon Cloud Directory. When creating objects, the system will provide you with the identifier of the created object. An object’s identifier is immutable and no two objects will ever share the same object identifier. To identify an object with ObjectIdentifier, the ObjectIdentifier must be wrapped in double quotes. </p> </li> <li> <p> <i>/some/path</i> - Identifies the object based on path</p> </li> <li> <p> <i>#SomeBatchReference</i> - Identifies the object in a batch call</p> </li> </ul>',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The reference that identifies an object.' }),
      AttributeUpdates: z
        .array(ObjectAttributeUpdateSchema)
        .meta({ description: 'The attributes update structure.' }),
    }),
  )
  .output(UpdateObjectAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111SchemaUpdateXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/schema/update#x-amz-data-partition',
    description:
      'Updates the schema name with a new name. Only development schema names can be updated.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9._-]*$/)
        .min(1)
        .max(32)
        .meta({ description: 'The name of the schema.' }),
    }),
  )
  .output(UpdateSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111TypedlinkFacetXAmzDataPartition = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/typedlink/facet#x-amz-data-partition',
    description:
      'Updates a <a>TypedLinkFacet</a>. For more information, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Name: z
        .string()
        .regex(/^[a-zA-Z0-9._-]*$/)
        .meta({ description: 'The unique name of the typed link facet.' }),
      AttributeUpdates: z
        .array(TypedLinkFacetAttributeUpdateSchema)
        .meta({ description: 'Attributes update structure.' }),
      IdentityAttributeOrder: z
        .array(AttributeNameSchema)
        .meta({
          description:
            'The order of identity attributes for the facet, from most significant to least significant. The ability to filter typed links considers the order that the attributes are defined on the typed link facet. When providing ranges to a typed link selection, any inexact ranges must be specified at the end. Any attributes that do not have a range specified are presumed to match the entire range. Filters are interpreted in the order of the attributes on the typed link facet, not the order in which they are supplied to any API calls. For more information about identity attributes, see <a href="https://docs.aws.amazon.com/clouddirectory/latest/developerguide/directory_objects_links.html#directory_objects_links_typedlink">Typed Links</a>.',
        }),
    }),
  )
  .output(UpdateTypedLinkFacetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111SchemaUpgradeapplied = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/schema/upgradeapplied',
    description:
      'Upgrades a single directory in-place using the <code>PublishedSchemaArn</code> with schema updates found in <code>MinorVersion</code>. Backwards-compatible minor version upgrades are instantaneously available for readers on all objects in the directory. Note: This is a synchronous API call and upgrades only one schema on a given directory per call. To upgrade multiple directories from one schema, you would need to call this API on each directory.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PublishedSchemaArn: z
        .string()
        .meta({ description: 'The revision of the published schema to upgrade the directory to.' }),
      DirectoryArn: z
        .string()
        .meta({
          description: 'The ARN for the directory to which the upgraded schema will be applied.',
        }),
      DryRun: z
        .boolean()
        .meta({
          description:
            'Used for testing whether the major version schemas are backward compatible or not. If schema compatibility fails, an exception would be thrown else the call would succeed but no changes will be saved. This parameter is optional.',
        })
        .exactOptional(),
    }),
  )
  .output(UpgradeAppliedSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAmazonclouddirectory20170111SchemaUpgradepublished = os
  .route({
    method: 'PUT',
    path: '/amazonclouddirectory/2017-01-11/schema/upgradepublished',
    description:
      'Upgrades a published schema under a new minor version revision using the current contents of <code>DevelopmentSchemaArn</code>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DevelopmentSchemaArn: z
        .string()
        .meta({
          description: 'The ARN of the development schema with the changes used for the upgrade.',
        }),
      PublishedSchemaArn: z
        .string()
        .meta({ description: 'The ARN of the published schema to be upgraded.' }),
      MinorVersion: z
        .string()
        .regex(/^[a-zA-Z0-9._-]*$/)
        .min(1)
        .max(10)
        .meta({
          description:
            'Identifies the minor version of the published schema that will be created. This parameter is NOT optional.',
        }),
      DryRun: z
        .boolean()
        .meta({
          description:
            'Used for testing whether the Development schema provided is backwards compatible, or not, with the publish schema provided by the user to be upgraded. If schema compatibility fails, an exception would be thrown else the call would succeed. This parameter is optional and defaults to false.',
        })
        .exactOptional(),
    }),
  )
  .output(UpgradePublishedSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

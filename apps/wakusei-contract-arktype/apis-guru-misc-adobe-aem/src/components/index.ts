import { type } from 'arktype'

export const BundleDataPropSchema = type({
  'key?': type('string').describe('Bundle data key'),
  'value?': type('string').describe('Bundle data value'),
})

export type BundleDataPropSchema = typeof BundleDataPropSchema.infer

export const BundleDataSchema = type({
  'category?': type('string').describe('Bundle category'),
  'fragment?': type('boolean').describe('Is bundle a fragment'),
  'id?': type('number.integer').describe('Bundle ID'),
  'name?': type('string').describe('Bundle name'),
  'props?': type(BundleDataPropSchema).array(),
  'state?': type('string').describe('Bundle state value'),
  'stateRaw?': type('number.integer').describe('Numeric raw bundle state value'),
  'symbolicName?': type('string').describe('Bundle symbolic name'),
  'version?': type('string').describe('Bundle version'),
})

export type BundleDataSchema = typeof BundleDataSchema.infer

export const BundleInfoSchema = type({
  'data?': type(BundleDataSchema).array(),
  's?': 'number.integer[]',
  'status?': type('string').describe('Status description of all bundles'),
})

export type BundleInfoSchema = typeof BundleInfoSchema.infer

export const InstallStatusSchema = type({
  'status?': type({ 'finished?': 'boolean', 'itemCount?': 'number.integer' }),
})

export type InstallStatusSchema = typeof InstallStatusSchema.infer

export const KeystoreChainItemsSchema = type({
  'issuer?': type('string').describe('e.g. "CN=Admin"'),
  'notAfter?': type('string').describe('e.g. "Sun Jun 30 23:59:50 AEST 2019"'),
  'notBefore?': type('string').describe('e.g. "Sun Jul 01 12:00:00 AEST 2018"'),
  'serialNumber?': type('number.integer').describe('18165099476682912368'),
  'subject?': type('string').describe('e.g. "CN=localhost"'),
})

export type KeystoreChainItemsSchema = typeof KeystoreChainItemsSchema.infer

export const KeystoreItemsSchema = type({
  'algorithm?': type('string').describe('e.g. "RSA"'),
  'alias?': type('string').describe('Keystore alias name'),
  'chain?': type(KeystoreChainItemsSchema).array(),
  'entryType?': type('string').describe('e.g. "privateKey"'),
  'format?': type('string').describe('e.g. "PKCS#8"'),
})

export type KeystoreItemsSchema = typeof KeystoreItemsSchema.infer

export const KeystoreInfoSchema = type({
  'aliases?': type(KeystoreItemsSchema).array(),
  'exists?': type('boolean').describe("False if truststore don't exist"),
})

export type KeystoreInfoSchema = typeof KeystoreInfoSchema.infer

export const SamlConfigurationPropertyItemsBooleanSchema = type({
  'description?': type('string').describe('Property description'),
  'is_set?': type('boolean').describe('True if property is set'),
  'name?': type('string').describe('property name'),
  'optional?': type('boolean').describe('True if optional'),
  'type?': type('number.integer').describe(
    'Property type, 1=String, 3=long, 11=boolean, 12=Password',
  ),
  'value?': type('boolean').describe('Property value'),
})

export type SamlConfigurationPropertyItemsBooleanSchema =
  typeof SamlConfigurationPropertyItemsBooleanSchema.infer

export const SamlConfigurationPropertyItemsStringSchema = type({
  'description?': type('string').describe('Property description'),
  'is_set?': type('boolean').describe('True if property is set'),
  'name?': type('string').describe('property name'),
  'optional?': type('boolean').describe('True if optional'),
  'type?': type('number.integer').describe(
    'Property type, 1=String, 3=long, 11=boolean, 12=Password',
  ),
  'value?': type('string').describe('Property value'),
})

export type SamlConfigurationPropertyItemsStringSchema =
  typeof SamlConfigurationPropertyItemsStringSchema.infer

export const SamlConfigurationPropertyItemsLongSchema = type({
  'description?': type('string').describe('Property description'),
  'is_set?': type('boolean').describe('True if property is set'),
  'name?': type('string').describe('property name'),
  'optional?': type('boolean').describe('True if optional'),
  'type?': type('number.integer').describe(
    'Property type, 1=String, 3=long, 11=boolean, 12=Password',
  ),
  'value?': type('number.integer').describe('Property value'),
})

export type SamlConfigurationPropertyItemsLongSchema =
  typeof SamlConfigurationPropertyItemsLongSchema.infer

export const SamlConfigurationPropertyItemsArraySchema = type({
  'description?': type('string').describe('Property description'),
  'is_set?': type('boolean').describe('True if property is set'),
  'name?': type('string').describe('property name'),
  'optional?': type('boolean').describe('True if optional'),
  'type?': type('number.integer').describe(
    'Property type, 1=String, 3=long, 11=boolean, 12=Password',
  ),
  'values?': type('string[]').describe('Property value'),
})

export type SamlConfigurationPropertyItemsArraySchema =
  typeof SamlConfigurationPropertyItemsArraySchema.infer

export const SamlConfigurationPropertiesSchema = type({
  'addGroupMemberships?': SamlConfigurationPropertyItemsBooleanSchema.describe(
    'Whether or not a user should be automatically added to CRX groups after successful authentication.',
  ),
  'assertionConsumerServiceURL?': SamlConfigurationPropertyItemsStringSchema.describe(
    'The (optional) AssertionConsumerServiceURL attribute of an Authn request specifies the location to which a  message MUST be sent to the requester.',
  ),
  'clockTolerance?': SamlConfigurationPropertyItemsLongSchema.describe(
    'Time tolerance in seconds to compensate clock skew between IDP and SP when validating Assertions.',
  ),
  'createUser?': SamlConfigurationPropertyItemsBooleanSchema.describe(
    'Whether or not to autocreate nonexisting users in the repository.',
  ),
  'defaultGroups?': SamlConfigurationPropertyItemsArraySchema.describe(
    'A list of default CRX groups users are added to after successful authentication.',
  ),
  'defaultRedirectUrl?': SamlConfigurationPropertyItemsStringSchema.describe(
    'The default location to redirect to after successful authentication.',
  ),
  'digestMethod?': SamlConfigurationPropertyItemsStringSchema.describe(
    'The digest algorithm to use when signing a SAML message.',
  ),
  'groupMembershipAttribute?': SamlConfigurationPropertyItemsStringSchema.describe(
    'The name of the attribute containing a list of CRX groups this user should be added to.',
  ),
  'handleLogout?': SamlConfigurationPropertyItemsBooleanSchema.describe(
    'Whether or not logout (dropCredentials) requests will be processed by this handler.',
  ),
  'idpCertAlias?': SamlConfigurationPropertyItemsStringSchema.describe(
    "The alias of the IdP's certificate in the global truststore. If this property is empty the authentication handler is disabled.",
  ),
  'idpHttpRedirect?': SamlConfigurationPropertyItemsBooleanSchema.describe(
    'Use an HTTP Redirect to the IDP URL instead of sending an AuthnRequest-message to request credentials. Use this for IDP initiated authentication.',
  ),
  'idpUrl?': SamlConfigurationPropertyItemsStringSchema.describe(
    'URL of the IDP where the SAML Authentication Request should be sent to. If this property is empty the authentication handler is disabled. (idpUrl)',
  ),
  'keyStorePassword?': SamlConfigurationPropertyItemsStringSchema.describe(
    "The password of the key-store of the 'authentication-service' system user.",
  ),
  'logoutUrl?': SamlConfigurationPropertyItemsStringSchema.describe(
    "URL of the IDP where the SAML Logout Request should be sent to. If this property is empty the authentication handler won't handle logouts.",
  ),
  'nameIdFormat?': SamlConfigurationPropertyItemsStringSchema.describe(
    'The value of the NameIDPolicy format parameter to send in the AuthnRequest message.',
  ),
  'path?': SamlConfigurationPropertyItemsArraySchema.describe(
    'Repository path for which this authentication handler should be used by Sling. If this is empty, the authentication handler will be disabled.',
  ),
  'service.ranking?': SamlConfigurationPropertyItemsLongSchema.describe(
    'OSGi Framework Service Ranking value to indicate the order in which to call this service. This is an int value where higher values designate higher precedence. Default value is 0.',
  ),
  'serviceProviderEntityId?': SamlConfigurationPropertyItemsStringSchema.describe(
    'ID which uniquely identifies this service provider with the identity provider. If this property is empty the authentication handler is disabled.',
  ),
  'signatureMethod?': SamlConfigurationPropertyItemsStringSchema.describe(
    'The signature algorithm to use when signing a SAML message.',
  ),
  'spPrivateKeyAlias?': SamlConfigurationPropertyItemsStringSchema.describe(
    "The alias of the SP's private key in the key-store of the 'authentication-service' system user. If this property is empty the handler will not be able to sign or decrypt messages.",
  ),
  'synchronizeAttributes?': SamlConfigurationPropertyItemsArraySchema.describe(
    'A list of attribute mappings (in the format \\attributename=path/relative/to/user/node\\) which should be stored in the repository on user-synchronization.',
  ),
  'useEncryption?': SamlConfigurationPropertyItemsBooleanSchema.describe(
    "Whether or not this authentication handler expects encrypted SAML assertions. If this is enabled the SP's private key must be provided in the key-store of the 'authentication-service' system user (see SP Private Key Alias above).",
  ),
  'userIDAttribute?': SamlConfigurationPropertyItemsStringSchema.describe(
    'The name of the attribute containing the user ID used to authenticate and create the user in the CRX repository. Leave empty to use the Subject:NameId.',
  ),
  'userIntermediatePath?': SamlConfigurationPropertyItemsStringSchema.describe(
    'User intermediate path to store created users.',
  ),
})

export type SamlConfigurationPropertiesSchema = typeof SamlConfigurationPropertiesSchema.infer

export const SamlConfigurationInfoSchema = type({
  'bundle_location?': type('string').describe('needed for configuration binding'),
  'description?': type('string').describe('Title'),
  'pid?': type('string').describe('Persistent Identity (PID)'),
  'properties?': SamlConfigurationPropertiesSchema,
  'service_location?': type('string').describe('needed for configuraiton binding'),
  'title?': type('string').describe('Title'),
})

export type SamlConfigurationInfoSchema = typeof SamlConfigurationInfoSchema.infer

export const TruststoreItemsSchema = type({
  'alias?': type('string').describe('Truststore alias name'),
  'entryType?': 'string',
  'issuer?': type('string').describe('e.g. "CN=Admin"'),
  'notAfter?': type('string').describe('e.g. "Sun Jun 30 23:59:50 AEST 2019"'),
  'notBefore?': type('string').describe('e.g. "Sun Jul 01 12:00:00 AEST 2018"'),
  'serialNumber?': type('number.integer').describe('18165099476682912368'),
  'subject?': type('string').describe('e.g. "CN=localhost"'),
})

export type TruststoreItemsSchema = typeof TruststoreItemsSchema.infer

export const TruststoreInfoSchema = type({
  'aliases?': type(TruststoreItemsSchema).array(),
  'exists?': type('boolean').describe("False if truststore don't exist"),
})

export type TruststoreInfoSchema = typeof TruststoreInfoSchema.infer

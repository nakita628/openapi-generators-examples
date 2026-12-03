import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { NetlicensingSchema } from './components'

export const contract = {
  getLicense: oc
    .route({
      method: 'GET',
      path: '/license',
      tags: ['License'],
      summary: 'List Licenses',
      description: 'Return a list of all Licenses for the current Vendor',
      successDescription: 'Successful request',
    })
    .output(v.array(NetlicensingSchema)),
  postLicense: oc
    .route({
      method: 'POST',
      path: '/license',
      tags: ['License'],
      summary: 'Create License',
      description: 'Creates a new License',
      successDescription: 'Successful request',
    })
    .output(NetlicensingSchema),
  getLicenseLicenseNumber: oc
    .route({
      method: 'GET',
      path: '/license/{licenseNumber}',
      tags: ['License'],
      summary: 'Get License',
      description: "Get License by a 'licenseNumber'",
      successDescription: 'Successful request',
    })
    .input(v.object({ licenseNumber: v.string() }))
    .output(NetlicensingSchema),
  postLicenseLicenseNumber: oc
    .route({
      method: 'POST',
      path: '/license/{licenseNumber}',
      tags: ['License'],
      summary: 'Update License',
      description: "Update License by a 'licenseNumber'",
      successDescription: 'Successful request',
    })
    .input(v.object({ licenseNumber: v.string() }))
    .output(NetlicensingSchema),
  deleteLicenseLicenseNumber: oc
    .route({
      method: 'DELETE',
      path: '/license/{licenseNumber}',
      tags: ['License'],
      summary: 'Delete License',
      description: "Delete License by a 'licenseNumber'",
      successDescription: 'Successful request',
    })
    .input(v.object({ licenseNumber: v.string() }))
    .output(NetlicensingSchema),
  getLicensee: oc
    .route({
      method: 'GET',
      path: '/licensee',
      tags: ['Licensee'],
      summary: 'List Licensees',
      description: 'Return a list of all Licensees for the current Vendor',
      successDescription: 'Successful request',
    })
    .output(v.array(NetlicensingSchema)),
  postLicensee: oc
    .route({
      method: 'POST',
      path: '/licensee',
      tags: ['Licensee'],
      summary: 'Create Licensee',
      description: 'Creates a new Licensee',
      successDescription: 'Successful request',
    })
    .output(NetlicensingSchema),
  getLicenseeLicenseeNumber: oc
    .route({
      method: 'GET',
      path: '/licensee/{licenseeNumber}',
      tags: ['Licensee'],
      summary: 'Get Licensee',
      description: "Return a Licensee by 'licenseeNumber'",
      successDescription: 'Successful request',
    })
    .input(v.object({ licenseeNumber: v.string() }))
    .output(NetlicensingSchema),
  postLicenseeLicenseeNumber: oc
    .route({
      method: 'POST',
      path: '/licensee/{licenseeNumber}',
      tags: ['Licensee'],
      summary: 'Update Licensee',
      description: 'Sets the provided properties to a Licensee. Return an updated Licensee',
      successDescription: 'Successful request',
    })
    .input(v.object({ licenseeNumber: v.string() }))
    .output(NetlicensingSchema),
  deleteLicenseeLicenseeNumber: oc
    .route({
      method: 'DELETE',
      path: '/licensee/{licenseeNumber}',
      tags: ['Licensee'],
      summary: 'Delete Licensee',
      description: "Delete a Licensee by 'number'",
      successDescription: 'Successful request',
    })
    .input(
      v.object({
        licenseeNumber: v.string(),
        forceCascade: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(NetlicensingSchema),
  postLicenseeLicenseeNumberTransfer: oc
    .route({
      method: 'POST',
      path: '/licensee/{licenseeNumber}/transfer',
      tags: ['Licensee'],
      summary: 'Transfer Licenses',
      description: 'Licenses transfer between Licensees',
      successDescription: 'Successful request',
    })
    .input(v.object({ licenseeNumber: v.string() }))
    .output(NetlicensingSchema),
  postLicenseeLicenseeNumberValidate: oc
    .route({
      method: 'POST',
      path: '/licensee/{licenseeNumber}/validate',
      tags: ['Licensee'],
      summary: 'Validate Licensee',
      description: 'Validates active Licenses of the Licensee',
      successDescription: 'Successful request',
    })
    .input(v.object({ licenseeNumber: v.string() }))
    .output(NetlicensingSchema),
  getLicensetemplate: oc
    .route({
      method: 'GET',
      path: '/licensetemplate',
      tags: ['License Template'],
      summary: 'List License Templates',
      description: 'Return a list of all License Templates for the current Vendor',
      successDescription: 'Successful request',
    })
    .output(v.array(NetlicensingSchema)),
  postLicensetemplate: oc
    .route({
      method: 'POST',
      path: '/licensetemplate',
      tags: ['License Template'],
      summary: 'Create License Template',
      description: 'Creates a new License Template',
      successDescription: 'Successful request',
    })
    .output(NetlicensingSchema),
  getLicensetemplateLicenseTemplateNumber: oc
    .route({
      method: 'GET',
      path: '/licensetemplate/{licenseTemplateNumber}',
      tags: ['License Template'],
      summary: 'Get License Template',
      description: "Return a License Template by 'licenseTemplateNumber'",
      successDescription: 'Successful request',
    })
    .input(v.object({ licenseTemplateNumber: v.string() }))
    .output(NetlicensingSchema),
  postLicensetemplateLicenseTemplateNumber: oc
    .route({
      method: 'POST',
      path: '/licensetemplate/{licenseTemplateNumber}',
      tags: ['License Template'],
      summary: 'Update License Template',
      description:
        'Sets the provided properties to a License Template. Return an updated License Template',
      successDescription: 'Successful request',
    })
    .input(v.object({ licenseTemplateNumber: v.string() }))
    .output(NetlicensingSchema),
  deleteLicensetemplateLicenseTemplateNumber: oc
    .route({
      method: 'DELETE',
      path: '/licensetemplate/{licenseTemplateNumber}',
      tags: ['License Template'],
      summary: 'Delete License Template',
      description: "Delete a License Template by 'number'.",
      successDescription: 'Successful request',
    })
    .input(
      v.object({
        licenseTemplateNumber: v.string(),
        forceCascade: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(NetlicensingSchema),
  getPaymentmethod: oc
    .route({
      method: 'GET',
      path: '/paymentmethod',
      tags: ['Payment Method'],
      summary: 'List Payment Methods',
      description: 'Return a list of all Payment Methods for the current Vendor',
      successDescription: 'Successful request',
    })
    .output(v.array(NetlicensingSchema)),
  getPaymentmethodPaymentMethodNumber: oc
    .route({
      method: 'GET',
      path: '/paymentmethod/{paymentMethodNumber}',
      tags: ['Payment Method'],
      summary: 'Get Payment Method',
      description: "Return a Payment Method info by 'paymentMethodNumber'",
      successDescription: 'Successful request',
    })
    .input(v.object({ paymentMethodNumber: v.string() }))
    .output(NetlicensingSchema),
  postPaymentmethodPaymentMethodNumber: oc
    .route({
      method: 'POST',
      path: '/paymentmethod/{paymentMethodNumber}',
      tags: ['Payment Method'],
      summary: 'Update Payment Method',
      description:
        'Sets the provided properties to a Payment Method. Return an updated Payment Method',
      successDescription: 'Successful request',
    })
    .input(v.object({ paymentMethodNumber: v.string() }))
    .output(NetlicensingSchema),
  getProduct: oc
    .route({
      method: 'GET',
      path: '/product',
      tags: ['Product'],
      summary: 'List Products',
      description: 'Return a list of all configured Products for the current Vendor',
      successDescription: 'Successful request',
    })
    .output(v.array(NetlicensingSchema)),
  postProduct: oc
    .route({
      method: 'POST',
      path: '/product',
      tags: ['Product'],
      summary: 'Create Product',
      description: 'Creates a new Product',
      successDescription: 'Successful request',
    })
    .output(NetlicensingSchema),
  getProductProductNumber: oc
    .route({
      method: 'GET',
      path: '/product/{productNumber}',
      tags: ['Product'],
      summary: 'Get Product',
      description: "Return a Product by 'productNumber'",
      successDescription: 'Successful request',
    })
    .input(v.object({ productNumber: v.string() }))
    .output(NetlicensingSchema),
  postProductProductNumber: oc
    .route({
      method: 'POST',
      path: '/product/{productNumber}',
      tags: ['Product'],
      summary: 'Update Product',
      description: 'Sets the provided properties to a Product. Return an updated Product',
      successDescription: 'Successful request',
    })
    .input(v.object({ productNumber: v.string() }))
    .output(NetlicensingSchema),
  deleteProductProductNumber: oc
    .route({
      method: 'DELETE',
      path: '/product/{productNumber}',
      tags: ['Product'],
      summary: 'Delete Product',
      description: "Delete a Product by 'number'",
      successDescription: 'Successful request',
    })
    .input(
      v.object({
        productNumber: v.string(),
        forceCascade: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(NetlicensingSchema),
  getProductmodule: oc
    .route({
      method: 'GET',
      path: '/productmodule',
      tags: ['Product Module'],
      summary: 'List Product Modules',
      description: 'Return a list of all Product Modules for the current Vendor',
      successDescription: 'Successful request',
    })
    .output(v.array(NetlicensingSchema)),
  postProductmodule: oc
    .route({
      method: 'POST',
      path: '/productmodule',
      tags: ['Product Module'],
      summary: 'Create Product Module',
      description: 'Creates a new Product Module',
      successDescription: 'Successful request',
    })
    .output(NetlicensingSchema),
  getProductmoduleProductModuleNumber: oc
    .route({
      method: 'GET',
      path: '/productmodule/{productModuleNumber}',
      tags: ['Product Module'],
      summary: 'Get Product Module',
      description: "Return a Product Module by 'productModuleNumber'",
      successDescription: 'Successful request',
    })
    .input(v.object({ productModuleNumber: v.string() }))
    .output(NetlicensingSchema),
  postProductmoduleProductModuleNumber: oc
    .route({
      method: 'POST',
      path: '/productmodule/{productModuleNumber}',
      tags: ['Product Module'],
      summary: 'Update Product Module',
      description:
        'Sets the provided properties to a Product Module. Return an updated Product Module',
      successDescription: 'Successful request',
    })
    .input(v.object({ productModuleNumber: v.string() }))
    .output(NetlicensingSchema),
  deleteProductmoduleProductModuleNumber: oc
    .route({
      method: 'DELETE',
      path: '/productmodule/{productModuleNumber}',
      tags: ['Product Module'],
      summary: 'Delete Product Module',
      description: "Delete a Product Module by 'number'",
      successDescription: 'Successful request',
    })
    .input(
      v.object({
        productModuleNumber: v.string(),
        forceCascade: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(NetlicensingSchema),
  getToken: oc
    .route({
      method: 'GET',
      path: '/token',
      tags: ['Token'],
      summary: 'List Tokens',
      description: 'Return a list of all tokens for the current Vendor',
      successDescription: 'Successful request',
    })
    .output(v.array(NetlicensingSchema)),
  postToken: oc
    .route({
      method: 'POST',
      path: '/token',
      tags: ['Token'],
      summary: 'Create token',
      description: "Create token by 'tokenType' and additional token parameters",
      successDescription: 'Successful request',
    })
    .output(NetlicensingSchema),
  getTokenTokenNumber: oc
    .route({
      method: 'GET',
      path: '/token/{tokenNumber}',
      tags: ['Token'],
      summary: 'Get token',
      description: "Return a token by 'tokenNumber'",
      successDescription: 'Successful request',
    })
    .input(v.object({ tokenNumber: v.string() }))
    .output(NetlicensingSchema),
  deleteTokenTokenNumber: oc
    .route({
      method: 'DELETE',
      path: '/token/{tokenNumber}',
      tags: ['Token'],
      summary: 'Delete token',
      description: "Delete a token by 'number'",
      successDescription: 'Successful request',
    })
    .input(v.object({ tokenNumber: v.string() }))
    .output(NetlicensingSchema),
  getTransaction: oc
    .route({
      method: 'GET',
      path: '/transaction',
      tags: ['Transaction'],
      summary: 'List Transactions',
      description: 'Return a list of all Transactions for the current Vendor',
      successDescription: 'Successful request',
    })
    .output(v.array(NetlicensingSchema)),
  postTransaction: oc
    .route({
      method: 'POST',
      path: '/transaction',
      tags: ['Transaction'],
      summary: 'Create Transaction',
      description: 'Creates a new Transaction',
      successDescription: 'Successful request',
    })
    .output(NetlicensingSchema),
  getTransactionTransactionNumber: oc
    .route({
      method: 'GET',
      path: '/transaction/{transactionNumber}',
      tags: ['Transaction'],
      summary: 'Get Transaction ',
      description: "Return a Transaction by 'transactionNumber'",
      successDescription: 'Successful request',
    })
    .input(v.object({ transactionNumber: v.string() }))
    .output(NetlicensingSchema),
  postTransactionTransactionNumber: oc
    .route({
      method: 'POST',
      path: '/transaction/{transactionNumber}',
      tags: ['Transaction'],
      summary: 'Update Transaction',
      description: 'Sets the provided properties to a Transaction. Return an updated Transaction',
      successDescription: 'Successful request',
    })
    .input(v.object({ transactionNumber: v.string() }))
    .output(NetlicensingSchema),
  getUtilityLicenseTypes: oc
    .route({
      method: 'GET',
      path: '/utility/licenseTypes',
      tags: ['Utility'],
      summary: 'List License Types',
      description: 'Return a list of all License Types supported by the service',
      successDescription: 'Successful request',
    })
    .output(NetlicensingSchema),
  getUtilityLicensingModels: oc
    .route({
      method: 'GET',
      path: '/utility/licensingModels',
      tags: ['Utility'],
      summary: 'List Licensing Models',
      description: 'Return a list of all licensing models supported by the service',
      successDescription: 'Successful request',
    })
    .output(NetlicensingSchema),
}

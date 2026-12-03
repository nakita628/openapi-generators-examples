import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getCodeCode: oc
    .route({
      method: 'GET',
      path: '/code/{code}',
      tags: ['Product'],
      summary: 'Retrieve product info for a particular barcode number (UPC, EAN, or ISBN).',
      successDescription: 'The product corresponding to the provided `code`',
    })
    .input(type({ code: type('string') }))
    .output(
      type({
        'barcodeUrl?': type('string.url').describe('The URL to the scannable barcode image.'),
        'codeType?': type("'UPC' | 'EAN' | 'ISBN'").describe(
          'The type of product code (UPC/EAN/ISBN).',
        ),
        'product?': type({
          'brand?': type('string').describe('The brand of the product (if available).'),
          'category?': type('string').describe('The category of the product (if available).'),
          'description?': type('string').describe('A description of the product (if available).'),
          'ean?': type('number.integer').describe('The EAN code of the product.'),
          'imageUrl?': type('string.url').describe('The URL for the product image.'),
          'name?': type('string').describe('The name of the product.'),
          'region?': type('string').describe('The region of the product.'),
          'specs?': type('string[][]').describe(
            'A list of additional item specifications (if available).',
          ),
          'upc?': type('number.integer').describe('The UPC code of the product.'),
        }).describe('all matching product details.'),
      }),
    ),
}

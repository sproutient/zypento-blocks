const { registerBlockCollection } = wp.blocks;
const { __ } = wp.i18n;

registerBlockCollection( 'zypento', { title: __( 'Zypento', 'zypento-blocks' ) } );

import "./blocks/woocommerce/collection/editor";
import "./blocks/table-of-contents/editor";
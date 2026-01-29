import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { ProductCard } from '../../../components/card/ProductCard';
import { products } from '../../../data/products';

export default {
  title: 'Custom Component/Card/ProductCard',
  component: ProductCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
## ProductCard

제품 카드 컴포넌트. hover 시 낮→밤 이미지 전환 효과.

### 동작 방식
1. 기본 상태: 낮 이미지(\`images[0]\`) 표시
2. hover: 밤 이미지(\`images[1]\`)가 opacity로 페이드인
3. 하단에 제품명, 타입 태그, 상태 라벨(lux·K) 표시

### Props
- \`product\`: 제품 데이터 객체 (title, type, lux, kelvin, images)
        `,
      },
    },
  },
  argTypes: {
    product: {
      description: '제품 데이터 객체 (title, type, lux, kelvin, images)',
      table: {
        type: { summary: 'object' },
      },
    },
  },
};

/** 기본 ProductCard - hover하여 낮→밤 전환을 확인하세요 */
export const Default = {
  args: {
    product: products[0],
  },
  render: (args) => (
    <Box sx={ { width: 320 } }>
      <ProductCard {...args} />
    </Box>
  ),
};

/** 제품 3종 비교 */
export const ThreeCards = {
  render: () => (
    <Stack direction="row" spacing={ 4 }>
      {products.slice(0, 3).map((product) => (
        <Box key={ product.id } sx={ { width: 280 } }>
          <ProductCard product={ product } />
        </Box>
      ))}
    </Stack>
  ),
};

/** 그리드 레이아웃 (3열) - 실제 ProductShowcase와 동일한 구조 */
export const GridLayout = {
  render: () => (
    <Box sx={ { width: 960 } }>
      <Grid container spacing={ 4 }>
        {products.slice(0, 6).map((product) => (
          <Grid key={ product.id } size={ { xs: 12, md: 4 } }>
            <ProductCard product={ product } />
          </Grid>
        ))}
      </Grid>
    </Box>
  ),
};

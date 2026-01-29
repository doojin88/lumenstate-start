import { forwardRef } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { CustomCard } from './CustomCard';

/**
 * ProductCard 컴포넌트
 *
 * 제품 카드. hover 시 낮(images[0]) → 밤(images[1]) 이미지가 opacity로 전환된다.
 *
 * 동작 방식:
 * 1. 기본 상태: 낮 이미지(images[0]) 표시
 * 2. hover: 밤 이미지(images[1])가 opacity 1로 페이드인
 * 3. 하단에 제품명, 타입 태그, 상태 라벨(lux·K) 표시
 *
 * Props:
 * @param {object} product - 제품 데이터 객체 [Required]
 * @param {string} product.title - 제품명
 * @param {string} product.type - 제품 타입 (ceiling, stand, wall, desk)
 * @param {number} product.lux - 조도 (lx)
 * @param {number} product.kelvin - 색온도 (K)
 * @param {Array} product.images - [낮 이미지, 밤 이미지]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <ProductCard product={products[0]} />
 */
const ProductCard = forwardRef(function ProductCard({
  product,
  sx,
  ...props
}, ref) {
  const { title, type, lux, kelvin, images } = product;
  const dayImage = images?.[0];
  const nightImage = images?.[1];

  return (
    <CustomCard
      ref={ref}
      variant="ghost"
      contentPadding="none"
      mediaRatio="auto"
      gap="sm"
      mediaSlot={
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            overflow: 'hidden',
          }}
        >
          {/* 낮 이미지 (기본) */}
          <Box
            component="img"
            src={dayImage}
            alt={`${title} - day`}
            sx={{
              display: 'block',
              width: '100%',
              height: 'auto',
            }}
          />

          {/* 밤 이미지 (hover 시 표시) */}
          {nightImage && (
            <Box
              component="img"
              src={nightImage}
              alt={`${title} - night`}
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: 0,
                transition: 'opacity 0.6s cubic-bezier(0.37, 0, 0.63, 1)',
              }}
            />
          )}
        </Box>
      }
      sx={{
        '&:hover .custom-card-media img:last-of-type': {
          opacity: 1,
        },
        ...sx,
      }}
      {...props}
    >
      <Stack spacing={0.5} sx={{ pt: 1 }}>
        {/* 제품명 */}
        <Typography
          variant="body2"
          sx={{
            fontWeight: 500,
            color: 'text.primary',
          }}
        >
          {title}
        </Typography>

        {/* 타입 태그 + 상태 라벨 */}
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography
            variant="caption"
            sx={{ color: 'text.secondary' }}
          >
            {type}
          </Typography>
          <Typography
            variant="caption"
            sx={{ color: 'text.secondary' }}
          >
            {lux} lx &middot; {kelvin} K
          </Typography>
        </Stack>
      </Stack>
    </CustomCard>
  );
});

export { ProductCard };
export default ProductCard;

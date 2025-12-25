interface AvatarProps {
  src: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  shape?: 'circle' | 'square';
  className?: string;
}

export const Avatar = ({
  src,
  alt,
  size = 'md',
  shape = 'circle',
  className = '',
}: AvatarProps) => {
  const sizeClasses = {
    sm: 'w-8',
    md: 'w-12',
    lg: 'w-16',
    xl: 'w-24',
  };

  const shapeClasses = {
    circle: 'rounded-full',
    square: 'rounded-xl',
  };

  return (
    <div className={`avatar ${className}`}>
      <div className={`${sizeClasses[size]} ${shapeClasses[shape]}`}>
        <img src={src} alt={alt} />
      </div>
    </div>
  );
};

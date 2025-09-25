import React, { useState, useEffect } from 'react';
import { Heart, Download, Eye } from 'lucide-react';

interface Image {
  id: number;
  url: string;
  title: string;
  photographer: string;
  category: string;
}

interface ImageGalleryProps {
  searchQuery: string;
  selectedCategory: string;
  onImageClick: (image: Image) => void;
}

export default function ImageGallery({ searchQuery, selectedCategory, onImageClick }: ImageGalleryProps) {
  const [images, setImages] = useState<Image[]>([]);
  const [filteredImages, setFilteredImages] = useState<Image[]>([]);
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);

  // Sample images from Pexels
  const sampleImages: Image[] = [
    {
      id: 1,
      url: 'https://images.pexels.com/photos/147411/italy-mountains-dawn-daybreak-147411.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Mountain Sunrise',
      photographer: 'Pixabay',
      category: 'Nature'
    },
    {
      id: 2,
      url: 'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Modern Architecture',
      photographer: 'João Cabral',
      category: 'Architecture'
    },
    {
      id: 3,
      url: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Coffee Morning',
      photographer: 'Ella Olsson',
      category: 'Lifestyle'
    },
    {
      id: 4,
      url: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Ocean Waves',
      photographer: 'Emiliano Arano',
      category: 'Nature'
    },
    {
      id: 5,
      url: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'City Lights',
      photographer: 'Aleksandar Pasaric',
      category: 'Architecture'
    },
    {
      id: 6,
      url: 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Fresh Salad',
      photographer: 'Ella Olsson',
      category: 'Food'
    },
    {
      id: 7,
      url: 'https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Desert Dunes',
      photographer: 'Pixabay',
      category: 'Travel'
    },
    {
      id: 8,
      url: 'https://images.pexels.com/photos/1402787/pexels-photo-1402787.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Urban Bridge',
      photographer: 'Free Nature Stock',
      category: 'Architecture'
    },
    {
      id: 9,
      url: 'https://images.pexels.com/photos/1640770/pexels-photo-1640770.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Breakfast Bowl',
      photographer: 'Ella Olsson',
      category: 'Food'
    },
    {
      id: 10,
      url: 'https://images.pexels.com/photos/1125328/pexels-photo-1125328.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Reading Time',
      photographer: 'Thought Catalog',
      category: 'Lifestyle'
    },
    {
      id: 11,
      url: 'https://images.pexels.com/photos/1366630/pexels-photo-1366630.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Forest Path',
      photographer: 'Luis del Río',
      category: 'Nature'
    },
    {
      id: 12,
      url: 'https://images.pexels.com/photos/1386604/pexels-photo-1386604.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Tokyo Streets',
      photographer: 'Jéshoots',
      category: 'Travel'
    },
    {
      id: 13,
      url: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Pasta Delight',
      photographer: 'Ella Olsson',
      category: 'Food'
    },
    {
      id: 14,
      url: 'https://images.pexels.com/photos/1559117/pexels-photo-1559117.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Meditation Space',
      photographer: 'Elly Fairytale',
      category: 'Lifestyle'
    },
    {
      id: 15,
      url: 'https://images.pexels.com/photos/1266810/pexels-photo-1266810.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Misty Mountains',
      photographer: 'eberhard grossgasteiger',
      category: 'Nature'
    },
    {
      id: 16,
      url: 'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Glass Building',
      photographer: 'Pixabay',
      category: 'Architecture'
    },
    {
      id: 17,
      url: 'https://images.pexels.com/photos/1371360/pexels-photo-1371360.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Bali Temple',
      photographer: 'Arnie Chou',
      category: 'Travel'
    },
    {
      id: 18,
      url: 'https://images.pexels.com/photos/1640767/pexels-photo-1640767.jpeg?auto=compress&cs=tinysrgb&w=600',
      title: 'Smoothie Bowl',
      photographer: 'Ella Olsson',
      category: 'Food'
    }
  ];

  useEffect(() => {
    setImages(sampleImages);
    setFilteredImages(sampleImages);
  }, []);

  useEffect(() => {
    let filtered = images;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(image => image.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(image =>
        image.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        image.photographer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        image.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredImages(filtered);
  }, [searchQuery, selectedCategory, images]);

  const handleDownload = (image: Image, e: React.MouseEvent) => {
    e.stopPropagation();
    const link = document.createElement('a');
    link.href = image.url;
    link.download = `${image.title.replace(/\s+/g, '-').toLowerCase()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="gallery" className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Curated Collection
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Discover breathtaking photography from talented artists around the world
          </p>
        </div>

        {filteredImages.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-2xl text-slate-500">No images found</p>
            <p className="text-slate-400 mt-2">Try adjusting your search or category filter</p>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
                onMouseEnter={() => setHoveredImage(image.id)}
                onMouseLeave={() => setHoveredImage(null)}
                onClick={() => onImageClick(image)}
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                />
                
                {/* Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-300 ${
                  hoveredImage === image.id ? 'opacity-100' : 'opacity-0'
                }`}>
                  
                  {/* Action Buttons */}
                  <div className="absolute top-4 right-4 flex space-x-2">
                    <button
                      onClick={(e) => handleDownload(image, e)}
                      className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors duration-200"
                    >
                      <Download className="h-4 w-4" />
                    </button>
                    <button className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-colors duration-200">
                      <Heart className="h-4 w-4" />
                    </button>
                  </div>
                  
                  {/* Image Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-white text-lg font-semibold mb-1">{image.title}</h3>
                    <p className="text-white/80 text-sm mb-2">by {image.photographer}</p>
                    <div className="flex items-center justify-between">
                      <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                        {image.category}
                      </span>
                      <div className="flex items-center space-x-1 text-white/80">
                        <Eye className="h-4 w-4" />
                        <span className="text-sm">View</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
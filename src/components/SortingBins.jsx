import React, { useState } from 'react';
import { Leaf, Recycle, Trash2, ArrowLeft, ArrowDown, ArrowRight } from 'lucide-react';

export default function SortingBins({ onSelectCategory, activeFeedbackBin }) {
  const [dragOverBin, setDragOverBin] = useState(null);

  const handleDragOver = (e, binId) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverBin !== binId) {
      setDragOverBin(binId);
    }
  };

  const handleDragLeave = (e, binId) => {
    e.preventDefault();
    if (dragOverBin === binId) {
      setDragOverBin(null);
    }
  };

  const handleDrop = (e, binId) => {
    e.preventDefault();
    setDragOverBin(null);
    onSelectCategory(binId);
  };

  return (
    <div className="sorting-bins-container">
      {/* 1. Tong Hijau - Organik */}
      <div
        className={`bin-item bin-organik ${
          dragOverBin === 'organik' ? 'bin-drag-target' : ''
        } ${activeFeedbackBin === 'organik' ? 'bin-active-pulse' : ''}`}
        onClick={() => onSelectCategory('organik')}
        onDragOver={(e) => handleDragOver(e, 'organik')}
        onDragLeave={(e) => handleDragLeave(e, 'organik')}
        onDrop={(e) => handleDrop(e, 'organik')}
        role="button"
        tabIndex={0}
        aria-label="Pilih Tong Organik"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectCategory('organik');
          }
        }}
      >
        <div className="bin-body">
          <div className="bin-lid-top"></div>
          <div className="bin-icon-wrapper">
            <Leaf size={32} />
          </div>
          <div className="bin-label-group">
            <span className="bin-main-title">Organik</span>
            <span className="bin-sub-title">Tong Hijau</span>
          </div>
          <div className="bin-key-badge">
            <ArrowLeft size={13} />
            <span>Kiri</span>
          </div>
        </div>
      </div>

      {/* 2. Tong Kuning - Daur Ulang */}
      <div
        className={`bin-item bin-daur-ulang ${
          dragOverBin === 'daur_ulang' ? 'bin-drag-target' : ''
        } ${activeFeedbackBin === 'daur_ulang' ? 'bin-active-pulse' : ''}`}
        onClick={() => onSelectCategory('daur_ulang')}
        onDragOver={(e) => handleDragOver(e, 'daur_ulang')}
        onDragLeave={(e) => handleDragLeave(e, 'daur_ulang')}
        onDrop={(e) => handleDrop(e, 'daur_ulang')}
        role="button"
        tabIndex={0}
        aria-label="Pilih Tong Daur Ulang"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectCategory('daur_ulang');
          }
        }}
      >
        <div className="bin-body">
          <div className="bin-lid-top"></div>
          <div className="bin-icon-wrapper">
            <Recycle size={32} />
          </div>
          <div className="bin-label-group">
            <span className="bin-main-title">Daur Ulang</span>
            <span className="bin-sub-title">Tong Kuning</span>
          </div>
          <div className="bin-key-badge">
            <ArrowDown size={13} />
            <span>Bawah</span>
          </div>
        </div>
      </div>

      {/* 3. Tong Merah - Residu & B3 */}
      <div
        className={`bin-item bin-residu ${
          dragOverBin === 'residu' ? 'bin-drag-target' : ''
        } ${activeFeedbackBin === 'residu' ? 'bin-active-pulse' : ''}`}
        onClick={() => onSelectCategory('residu')}
        onDragOver={(e) => handleDragOver(e, 'residu')}
        onDragLeave={(e) => handleDragLeave(e, 'residu')}
        onDrop={(e) => handleDrop(e, 'residu')}
        role="button"
        tabIndex={0}
        aria-label="Pilih Tong Residu dan B3"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectCategory('residu');
          }
        }}
      >
        <div className="bin-body">
          <div className="bin-lid-top"></div>
          <div className="bin-icon-wrapper">
            <Trash2 size={32} />
          </div>
          <div className="bin-label-group">
            <span className="bin-main-title">Residu & B3</span>
            <span className="bin-sub-title">Tong Merah</span>
          </div>
          <div className="bin-key-badge">
            <ArrowRight size={13} />
            <span>Kanan</span>
          </div>
        </div>
      </div>
    </div>
  );
}

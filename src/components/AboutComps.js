import "../css/About.css";
// import styled from "styled-components";
import React from "react";
import { usePendaftaran, formatTanggal, SERI } from "../lib/pendaftaran";

const AboutComps = () => {
  // Judul dan tombol mengikuti togel pendaftaran di dasbor IYSA.
  const { memuat, identitas, keadaan, guidebook } = usePendaftaran();
  const tahun = identitas?.tahun ?? "2027";
  const label = memuat
    ? "Memuat…"
    : keadaan === "buka"
    ? "Daftar disini!!"
    : keadaan === "belum"
    ? "Segera Dibuka"
    : keadaan === "tutup"
    ? "Pendaftaran Ditutup"
    : "Info pendaftaran";
  const href = keadaan === "buka" || keadaan === "tak_diketahui" ? "/homeindo" : "#!";
  return (
    <section className="her">
      <div className="container">
        <div className="row ">
        <div className="col-md-6  hero-image text-center">
            <img src="assets/logo/LKTIN.png " className="img-fluid" alt="gambar 1"></img>
          </div>
          <div className="col-md-6 hero-content mt-auto mb-auto text-center">
            <h1 className="">{keadaan === "buka" ? `Dibuka Pendaftaran ${tahun}` : `Segera Hadir ${tahun}`}</h1>
            <h1 className="">SMART RESEARCHER LKTIN</h1>
            <h2 className="">Lomba Karya Tulis Ilmiah Nasional</h2>
            {/* <p className="">
                Indonesian Young Scientist Association (IYSA) is an institution
                engaged in developing Indonesian students potential, talents, and
                creativity by providing them opportunities to participate in
                scientific and non competitive competitions also activities in
                Indonesia and abroad.
              </p>
              <p>
                Since its inception, IYSA has been active in various activities so
                that it can be affiliated with many countries such as: Malaysia,
                Thailand, Singapore, China, India, Korea, Taiwan, Turkey, Tunisia,
                Egypt, Abu Dhabi and so on.{" "}
              </p> */}
            {/* <a href="/About" className="btn btn-primary">
                See More
              </a> */}
            <button type="button" className="slep btn-outline-primary m-3">
              <a href={href} rel="noreferrer noopener">
                 {label}
              </a>
            </button>
            {/* Guidebook hanya bila sudah diterbitkan dari dasbor; membuka modal panduan IYSA. */}
            {guidebook && (
              <button type="button" className="slep btn-outline-primary m-3">
                <a href={guidebook.url} target="_blank" rel="noreferrer noopener" data-iysa-panduan={SERI}>
                  Buku Panduan
                </a>
              </button>
            )}
            {/* Tanggal di luar tombol supaya tombol tetap satu baris dan sejajar. */}
            {!memuat && keadaan === "belum" && identitas?.pendaftaran_buka && (
              <p className="mb-0" style={{ fontWeight: 600, textAlign: "center" }}>
                Pendaftaran dibuka {formatTanggal(identitas.pendaftaran_buka)}
              </p>
            )}
            {/* <button type="button" class="slep btn-outline-primary m-3">
              <a href="/homeindo" rel="noreferrer noopener">
                 Daftar disini!!
              </a>
            </button>
            <button type="button" class="slep btn-outline-primary m-3">
              <a href="https://drive.google.com/file/d/1tGTA9Gizlb7k5I1VtzLo_mZ8HU52lyrs/view?usp=sharing" target="_blank" rel="noreferrer noopener">
                 Buku Panduan
              </a>
            </button> */}
          </div>

        
        </div>
      </div>
    </section>
  );
};

export default AboutComps;

// const Wrapper = styled.section`
//   padding-top: 80px;
//   width: 100%;
//   min-height: 840px;
//   @media (max-width: 960px) {
//     flex-direction: column;
//   }
// `;
// const LeftSide = styled.div`
//   width: 50%;
//   height: 100%;
//   @media (max-width: 960px) {
//     width: 100%;
//     order: 2;
//     margin: 50px 0;
//     text-align: center;
//   }
//   @media (max-width: 560px) {
//     margin: 80px 0 50px 0;
//   }
// `;
// const RightSide = styled.div`
//   width: 50%;
//   height: 100%;
//   @media (max-width: 960px) {
//     width: 100%;
//     order: 1;
//     margin-top: 30px;
//   }
// `;
// const HeaderP = styled.div`
//   max-width: 470px;
//   padding: 15px 0 50px 0;
//   line-height: 1.5rem;
//   @media (max-width: 960px) {
//     padding: 15px 0 50px 0;
//     text-align: center;
//     max-width: 100%;
//   }
// `;
// const BtnWrapper = styled.div`
//   max-width: 190px;
//   @media (max-width: 960px) {
//     margin: 0 auto;
//   }
// `;
// const GreyDiv = styled.div`
//   width: 30%;
//   height: 700px;
//   position: absolute;
//   top: 0;
//   right: 0;
//   z-index: 0;
//   @media (max-width: 960px) {
//     display: none;
//   }
// `;
// const ImageWrapper = styled.div`
//   display: flex;
//   justify-content: flex-end;
//   position: relative;
//   z-index: 9;
//   @media (max-width: 960px) {
//     width: 100%;
//     justify-content: center;
//   }
// `;
// const Img = styled.img`
//   @media (max-width: 560px) {
//     width: 80%;
//     height: auto;
//   }
// `;
// const QuoteWrapper = styled.div`
//   position: absolute;
//   left: 0;
//   bottom: 50px;
//   max-width: 330px;
//   padding: 30px;
//   z-index: 99;
//   @media (max-width: 960px) {
//     left: 20px;
//   }
//   @media (max-width: 560px) {
//     bottom: -50px;
//   }
// `;
// const QuotesWrapper = styled.div`
//   position: absolute;
//   left: -20px;
//   top: -10px;
// `;
// const DotsWrapper = styled.div`
//   position: absolute;
//   right: -100px;
//   bottom: 100px;
//   z-index: 2;
//   @media (max-width: 960px) {
//     right: 100px;
//   }
//   @media (max-width: 560px) {
//     display: none;
//   }
// `;

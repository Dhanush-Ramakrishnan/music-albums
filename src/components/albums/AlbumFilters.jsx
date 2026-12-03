"use client";

import { Button, Col, Input, Row, Select } from "antd";
import { useFilters } from "@/context/FiltersContext";
import { SORT_OPTIONS } from "@/lib/filterAlbums";

export default function AlbumFilters({ genres, resultCount }) {
  const { filters, dispatch } = useFilters();

  return (
    <Row gutter={[12, 12]} align="middle" style={{ marginBottom: 24 }}>
      <Col xs={24} md={10}>
        <Input.Search
          allowClear
          placeholder="Search album or artist"
          aria-label="Search albums"
          value={filters.query}
          onChange={(e) =>
            dispatch({ type: "SET_QUERY", value: e.target.value })
          }
        />
      </Col>
      <Col xs={12} md={5}>
        <Select
          style={{ width: "100%" }}
          aria-label="Filter by genre"
          value={filters.genre}
          onChange={(value) => dispatch({ type: "SET_GENRE", value })}
          options={[
            { value: "all", label: "All genres" },
            ...genres.map((g) => ({ value: g, label: g })),
          ]}
        />
      </Col>
      <Col xs={12} md={5}>
        <Select
          style={{ width: "100%" }}
          aria-label="Sort albums"
          value={filters.sort}
          onChange={(value) => dispatch({ type: "SET_SORT", value })}
          options={SORT_OPTIONS}
        />
      </Col>
      <Col xs={24} md={4} style={{ textAlign: "right" }}>
        <span aria-live="polite">{resultCount} albums </span>
        <Button type="link" onClick={() => dispatch({ type: "RESET" })}>
          Reset
        </Button>
      </Col>
    </Row>
  );
}
